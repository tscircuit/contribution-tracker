import { auditedPaymentStatus } from "./audited-sponsorship-preview"
import { sponsorshipPlanFingerprint } from "./sponsorship-expense-send"
import type {
  SendExpense,
  SendLedger,
  SendPlan,
} from "./sponsorship-expense-send"
import {
  verifyReviewedExpenseExclusions,
  type ReviewedExpenseExclusion,
} from "./sponsorship-expense-exclusions"

export interface SponsorshipBatchCandidate {
  plan: SendPlan
  exclusions: ReviewedExpenseExclusion[]
}
export interface SponsorshipBatchRow {
  username: string
  amountCents: number
  outcome: "ready" | "created" | "paid" | "existing" | "blocked"
  reason?: string
  expenseId?: string
  expenseLegacyId?: number
  expenseStatus?: string
  invitationRequested?: boolean | null
}
export interface SponsorshipBatchContext {
  list: (plan: SendPlan) => Promise<SendExpense[]>
  readLedger: (plan: SendPlan) => Promise<SendLedger | null>
  send: (candidate: SponsorshipBatchCandidate) => Promise<{
    outcome: "created" | "existing"
    expense: SendExpense
    invitationRequested: boolean | null
  }>
  assertSnapshot: () => void | Promise<void>
  checkpoint: (rows: SponsorshipBatchRow[]) => Promise<void>
}

export async function runSponsorshipBatch(
  {
    month,
    candidates,
    blocked = [],
    operation,
  }: {
    month: string
    candidates: SponsorshipBatchCandidate[]
    blocked?: SponsorshipBatchRow[]
    operation: "preview" | "send_invoices"
  },
  context: SponsorshipBatchContext,
) {
  if (operation !== "preview" && operation !== "send_invoices")
    throw new Error("Choose preview or send_invoices")
  const identities = new Set<number>()
  const payees = new Set<string>()
  for (const { plan } of candidates) {
    if (
      plan.month !== month ||
      identities.has(plan.githubId) ||
      payees.has(plan.payeeId)
    )
      throw new Error(
        "Conflicting contributor, recipient or contribution month in payout plan",
      )
    identities.add(plan.githubId)
    payees.add(plan.payeeId)
  }
  const rows: SponsorshipBatchRow[] = [...blocked]
  const reconcileReferences = new Set<string>()
  for (const candidate of candidates) {
    const { plan, exclusions } = candidate
    const row: SponsorshipBatchRow = {
      username: plan.username,
      amountCents: plan.amountCents,
      outcome: "blocked",
    }
    try {
      const expenses = await context.list(plan)
      verifyReviewedExpenseExclusions({ expenses, exclusions, month })
      const excludedIds = new Set(exclusions.map((entry) => entry.id))
      const visible = expenses.filter((expense) => !excludedIds.has(expense.id))
      const payment = auditedPaymentStatus({
        ...plan,
        payeeId: plan.payeeId,
        expenses: visible,
        month,
      })
      const prior = await context.readLedger(plan)
      if (
        prior &&
        (prior.reference !== plan.reference ||
          prior.fingerprint !== sponsorshipPlanFingerprint(plan))
      )
        throw new Error(
          "The CSV amount, invoice items or recipient differs from a previous attempt; reconcile before resending",
        )
      if (
        prior?.expenseId &&
        !payment.expenses.some((expense) => expense.id === prior.expenseId)
      )
        throw new Error(
          "Recorded invoice is not visible with the expected contribution reference",
        )
      if (payment.expenses.length > 1)
        throw new Error("Multiple contribution-month expenses require review")
      const existing = payment.expenses[0]
      if (existing) {
        row.expenseId = existing.id
        row.expenseLegacyId = existing.legacyId
        row.expenseStatus = existing.status
        if (
          existing.amountCents !== plan.amountCents ||
          existing.currency !== "USD"
        )
          throw new Error(
            "Existing invoice amount differs from the current CSV; reconcile it before sending",
          )
        if (payment.status === "paid") row.outcome = "paid"
        else if (payment.status === "partial-payment-review")
          throw new Error(
            "Partial payment requires review; no automatic top-up",
          )
        else row.outcome = "existing"
        if (
          prior &&
          !prior.expenseId &&
          existing.amountCents === plan.amountCents
        )
          reconcileReferences.add(plan.reference)
      } else if (prior)
        throw new Error(
          "A previous attempt is unresolved; reconcile it before retrying",
        )
      else if (payment.status !== "unpaid")
        throw new Error("Unassigned expenses require contribution-month review")
      else row.outcome = "ready"
    } catch (error) {
      row.outcome = "blocked"
      row.reason =
        error instanceof Error ? error.message : "Expense reconciliation failed"
    }
    rows.push(row)
  }
  await context.checkpoint(rows)
  try {
    await context.assertSnapshot()
  } catch {
    blockReadyRows(rows, "Payout sources changed; start a fresh run")
    await context.checkpoint(rows)
    return rows
  }
  if (operation === "preview") return rows
  for (const candidate of candidates) {
    const row = rows.find(
      (entry) => entry.username === candidate.plan.username,
    )!
    if (
      row.outcome !== "ready" &&
      !reconcileReferences.has(candidate.plan.reference)
    )
      continue
    try {
      await context.assertSnapshot()
    } catch {
      blockReadyRows(
        rows,
        "Payout sources changed; remaining invoices were not created",
      )
      await context.checkpoint(rows)
      return rows
    }
    try {
      const result = await context.send(candidate)
      if (
        result.expense.amountCents !== candidate.plan.amountCents ||
        result.expense.currency !== "USD"
      )
        throw new Error(
          "An existing invoice differs from the current CSV; reconcile before sending",
        )
      row.outcome =
        result.outcome === "existing" && result.expense.status === "PAID"
          ? "paid"
          : result.outcome
      row.expenseId = result.expense.id
      row.expenseLegacyId = result.expense.legacyId
      row.expenseStatus = result.expense.status
      row.invitationRequested = result.invitationRequested
    } catch (error) {
      row.outcome = "blocked"
      row.reason =
        error instanceof Error
          ? error.message
          : "Invoice creation is uncertain; reconcile before retrying"
    }
    await context.checkpoint(rows)
  }
  return rows
}

function blockReadyRows(rows: SponsorshipBatchRow[], reason: string) {
  for (const row of rows)
    if (row.outcome === "ready") {
      row.outcome = "blocked"
      row.reason = reason
    }
}

function escapeCell(text: string) {
  return text.replace(/\|/g, "\\|").replace(/[\r\n]+/g, " ")
}
export function renderSponsorshipBatch({
  month,
  operation,
  csvSha256,
  rows,
}: {
  month: string
  operation: string
  csvSha256: string
  rows: SponsorshipBatchRow[]
}) {
  const created = rows.filter((row) => row.outcome === "created")
  const ready = rows.filter((row) => row.outcome === "ready")
  return `# Sponsorship payouts — ${month}

Operation: **${operation}**. Source: \`sponsorships/${month}.csv\` (SHA-256 \`${csvSha256}\`).
${created.length} invitations created; ${ready.length} ready; ${rows.filter((row) => row.outcome === "paid" || row.outcome === "existing").length} already paid/existing; ${rows.filter((row) => row.outcome === "blocked").length} require review.
Created invoice total: **$${(created.reduce((sum, row) => sum + row.amountCents, 0) / 100).toFixed(2)} USD**. Ready total: **$${(ready.reduce((sum, row) => sum + row.amountCents, 0) / 100).toFixed(2)} USD**.

| Contributor | CSV amount | Result | Expense | Details |
| --- | ---: | --- | --- | --- |
${rows.map((row) => `| ${escapeCell(row.username)} | $${(row.amountCents / 100).toFixed(2)} | ${row.outcome} | ${row.expenseLegacyId ? `[${row.expenseStatus}](https://opencollective.com/tscircuit-contributors/expenses/${row.expenseLegacyId})` : "—"} | ${escapeCell(row.reason ?? (row.invitationRequested ? "Invitation requested; inbox delivery not verified" : ""))} |`).join("\n")}

This workflow creates expense invitations. It does not approve expenses or transfer money. Existing invoices, changed plans, partial payments and uncertain attempts are never automatically recreated.
`
}
