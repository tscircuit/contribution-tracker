import {
  reviewedExpenseExclusionsForMonth,
  verifyReviewedExpenseExclusions,
  type ReviewedExpenseExclusion,
} from "./sponsorship-expense-exclusions"
import { auditedPaymentStatus } from "./audited-sponsorship-preview"
import { PAYER_SLUG } from "./sponsorship-expense-report"
import type { SendExpense, SendPlan } from "./sponsorship-expense-send"
import type { SponsorshipRow } from "./sponsorship-profile-matching"
import { MATCHING_MONTH } from "./sponsorship-profile-matching"

interface MatchedContributor {
  username: string
  amountCents: number
  githubId?: number
  profileUrl?: string | null
  openCollectiveId?: string
  status: string
}

interface PreviewContext {
  query: (
    query: string,
    variables: Record<string, unknown>,
  ) => Promise<{
    me?: { id?: string }
    account?: {
      id?: string
      slug?: string
      legacyId?: number
      isAdmin?: boolean
    }
  }>
  listExpenses: (
    plan: Pick<SendPlan, "payeeId" | "payeeLegacyId" | "payeeSlug">,
  ) => Promise<SendExpense[]>
}

export async function buildSponsorshipPreview(
  {
    sponsorships,
    matching,
    sourceSha256,
    profilesSha256,
    reviewedExclusions = [],
  }: {
    reviewedExclusions?: ReviewedExpenseExclusion[]
    sponsorships: SponsorshipRow[]
    matching: {
      month: string
      sourceSha256: string
      profilesSha256: string
      rows: MatchedContributor[]
      missingProfiles: string[]
    }
    sourceSha256: string
    profilesSha256: string
  },
  context: PreviewContext,
) {
  if (
    matching.month !== MATCHING_MONTH ||
    matching.sourceSha256 !== sourceSha256 ||
    matching.profilesSha256 !== profilesSha256
  )
    throw new Error(
      "Sponsorship sources changed; regenerate the matching report",
    )
  if (
    !Array.isArray(matching.missingProfiles) ||
    matching.missingProfiles.some((username) => typeof username !== "string")
  )
    throw new Error(
      "Matching report must identify missing profiles; regenerate it",
    )
  const declaredMissing = new Set(
    matching.missingProfiles.map((username) => username.toLowerCase()),
  )
  if (
    declaredMissing.size !== matching.missingProfiles.length ||
    matching.missingProfiles.some(
      (username) =>
        !sponsorships.some(
          (row) => row.username.toLowerCase() === username.toLowerCase(),
        ),
    )
  )
    throw new Error("Invalid missing-profile list in matching report")
  const access = await context.query(
    "query PreviewAccess($slug:String!){me{id} account(slug:$slug){slug ... on Collective{isAdmin}}}",
    { slug: PAYER_SLUG },
  )
  if (
    !access.me?.id ||
    access.account?.slug !== PAYER_SLUG ||
    access.account.isAdmin !== true
  )
    throw new Error(
      "Collective admin visibility is required; unpaid status cannot be established",
    )
  const rows = []
  const missingProfiles: string[] = []
  const recipients = new Set<string>()
  for (const sponsorship of sponsorships) {
    const matches = matching.rows.filter(
      (row) =>
        row.username.toLowerCase() === sponsorship.username.toLowerCase(),
    )
    if (declaredMissing.has(sponsorship.username.toLowerCase())) {
      if (matches.length)
        throw new Error("Contributor is both matched and missing a profile")
      missingProfiles.push(sponsorship.username)
      continue
    }
    if (
      matches.length !== 1 ||
      matches[0].amountCents !== sponsorship.amountCents
    )
      throw new Error(
        "Sponsorship matching report differs from the current CSV",
      )
    const matched = matches[0]
    if (
      !matched.openCollectiveId ||
      !matched.profileUrl ||
      !Number.isSafeInteger(matched.githubId) ||
      matched.githubId! <= 0
    )
      throw new Error(
        `Contributor profile unavailable: ${sponsorship.username}`,
      )
    const slug = matched.profileUrl.split("/").at(-1)!
    const lookup = await context.query(
      "query PreviewPayee($slug:String!){account(slug:$slug){id legacyId slug}}",
      { slug },
    )
    const account = lookup.account
    if (
      account?.id !== matched.openCollectiveId ||
      account.slug !== slug ||
      !Number.isSafeInteger(account.legacyId) ||
      account.legacyId! <= 0
    )
      throw new Error("Recipient identity changed")
    if (recipients.has(account.id))
      throw new Error(
        "Multiple contributors resolve to the same Open Collective account",
      )
    recipients.add(account.id)
    const expenses = await context.listExpenses({
      payeeId: account.id,
      payeeLegacyId: account.legacyId!,
      payeeSlug: slug,
    })
    const exclusions = reviewedExpenseExclusionsForMonth({
      entries: reviewedExclusions,
      month: MATCHING_MONTH,
      payeeId: account.id,
    })
    verifyReviewedExpenseExclusions({
      expenses,
      exclusions,
      month: MATCHING_MONTH,
    })
    const excludedIds = new Set(exclusions.map((entry) => entry.id))
    const reviewedExpenses = expenses.filter((expense) =>
      excludedIds.has(expense.id),
    )
    const payment = auditedPaymentStatus({
      ...sponsorship,
      month: MATCHING_MONTH,
      githubId: matched.githubId!,
      payeeId: account.id,
      expenses: expenses.filter((expense) => !excludedIds.has(expense.id)),
    })
    // The sender blocks every existing period expense, even a paid zero-dollar one.
    if (payment.status === "unpaid" && payment.expenses.length > 0)
      payment.status = "existing-expense-do-not-resend"
    rows.push({
      ...sponsorship,
      profileUrl: matched.profileUrl,
      reviewedExpenses,
      ...payment,
    })
  }
  const readyCents = rows
    .filter((row) => row.status === "unpaid")
    .reduce((sum, row) => sum + row.remainingCents, 0)
  const reviewCents = rows
    .filter((row) => row.status !== "paid" && row.status !== "unpaid")
    .reduce((sum, row) => sum + row.remainingCents, 0)
  const sponsorshipCents = rows.reduce((sum, row) => sum + row.amountCents, 0)
  const totalCents = readyCents + reviewCents
  if (
    ![sponsorshipCents, readyCents, reviewCents, totalCents].every(
      Number.isSafeInteger,
    )
  )
    throw new Error("Unsafe sponsorship total")
  return {
    month: MATCHING_MONTH,
    currency: "USD",
    sponsorshipCents,
    readyCents,
    reviewCents,
    totalCents,
    rows,
    missingProfiles,
  }
}

function formatUsd(amountCents: number) {
  return `$${(amountCents / 100).toFixed(2)}`
}

function expenseLinks(expenses: SendExpense[]) {
  return (
    expenses
      .map(
        (expense) =>
          `[${expense.status} ${expense.currency} ${(expense.amountCents / 100).toFixed(2)}](https://opencollective.com/${PAYER_SLUG}/expenses/${expense.legacyId})`,
      )
      .join(", ") || "—"
  )
}

export function renderSponsorshipPreview(
  preview: Awaited<ReturnType<typeof buildSponsorshipPreview>>,
) {
  return `# Sponsorship preview — ${preview.month}

**Read only. No expenses, invoices, emails or payments are sent.**

Matched sponsorship total: **${formatUsd(preview.sponsorshipCents)} USD**.
Ready to invoice: **${formatUsd(preview.readyCents)} USD**. Remaining amount requiring review: **${formatUsd(preview.reviewCents)} USD**.
Amounts come from the current sponsorship CSV. “Ready” means no blocking expense was found; invoices still require the separate create_invoice operation.

| Contributor | Sponsorship | Paid for ${preview.month} | Remaining | Status | Existing ${preview.month} expenses | Reviewed prior expenses |
| --- | ---: | ---: | ---: | --- | --- | --- |
${preview.rows.map((row) => `| [${row.username}](${row.profileUrl}) | ${formatUsd(row.amountCents)} | ${formatUsd(row.paidCents)} | ${formatUsd(row.remainingCents)} | ${row.status} | ${expenseLinks(row.expenses)} | ${expenseLinks(row.reviewedExpenses)} |`).join("\n")}

Missing profiles (not included in totals): ${preview.missingProfiles.join(", ") || "none"}.

Paid expenses are matched by recipient and ${preview.month} contribution reference, regardless of payment date. Reviewed prior payments are listed separately and do not settle ${preview.month}. Pending invoices, partial payments and unassigned expenses require review and are not counted as ready to invoice.
`
}
