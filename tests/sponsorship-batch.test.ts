import { expect, test } from "bun:test"
import {
  runSponsorshipBatch,
  renderSponsorshipBatch,
  type SponsorshipBatchCandidate,
  type SponsorshipBatchContext,
  type SponsorshipBatchRow,
} from "../lib/sponsorship-batch"
import {
  sendExpenseOnce,
  type SendExpense,
  type SendLedger,
  type LedgerStore,
} from "../lib/sponsorship-expense-send"

type GithubId = number
function candidate(id: number, amountCents = 7000): SponsorshipBatchCandidate {
  return {
    plan: {
      month: "2026-12",
      githubId: id,
      username: `user-${id}`,
      payerSlug: "tscircuit-contributors",
      payeeId: `payee-${id}`,
      payeeLegacyId: id,
      payeeSlug: `profile-${id}`,
      amountCents,
      reference: `tscircuit-contributors:github:${id}:sponsorship:2026-12`,
      items: [
        {
          description: "Merged PR",
          amountV2: { valueInCents: amountCents, currency: "USD" },
        },
      ],
    },
    exclusions: [],
  }
}
class MemoryLedger implements LedgerStore {
  record: SendLedger | null = null
  async read() {
    return this.record
  }
  async write(record: SendLedger) {
    this.record = record
  }
}
class BatchFixture implements SponsorshipBatchContext {
  expenses: SendExpense[] = []
  ledgers = new Map<GithubId, MemoryLedger>()
  creates = 0
  sends = 0
  checks = 0
  failPayee?: string
  uncertainPayee?: string
  changeAfterCreates?: number
  snapshots: SponsorshipBatchRow[][] = []
  ledger(id: GithubId) {
    let ledger = this.ledgers.get(id)
    if (!ledger) {
      ledger = new MemoryLedger()
      this.ledgers.set(id, ledger)
    }
    return ledger
  }
  async list() {
    return this.expenses
  }
  async readLedger(plan: SponsorshipBatchCandidate["plan"]) {
    return this.ledger(plan.githubId).read()
  }
  assertSnapshot() {
    this.checks++
    if (
      this.changeAfterCreates !== undefined &&
      this.creates >= this.changeAfterCreates
    )
      throw new Error("CSV changed")
  }
  async checkpoint(rows: SponsorshipBatchRow[]) {
    this.snapshots.push(structuredClone(rows))
  }
  async send({ plan }: SponsorshipBatchCandidate) {
    this.sends++
    return sendExpenseOnce({
      plan,
      ledger: this.ledger(plan.githubId),
      excludedIds: new Set(),
      remote: {
        list: async () => this.expenses,
        create: async () => {
          if (plan.payeeId === this.failPayee)
            throw new Error("Remote unavailable; reservation retained")
          this.creates++
          const expense: SendExpense = {
            id: `expense-${plan.githubId}`,
            legacyId: plan.githubId,
            status: "DRAFT",
            reference: plan.reference,
            payeeId: plan.payeeId,
            amountCents: plan.amountCents,
            currency: "USD",
          }
          this.expenses.push(expense)
          if (plan.payeeId === this.uncertainPayee)
            throw new Error("Timeout after server creation")
          return expense
        },
      },
    })
  }
}

test("one send processes every eligible contributor at their CSV amount", async () => {
  const context = new BatchFixture()
  const rows = await runSponsorshipBatch(
    {
      month: "2026-12",
      candidates: [candidate(1, 13500), candidate(2, 20000)],
      operation: "send_invoices",
    },
    context,
  )
  expect(rows.map((row) => row.outcome)).toEqual(["created", "created"])
  expect(context.expenses.map((expense) => expense.amountCents)).toEqual([
    13500, 20000,
  ])
  expect(rows.every((row) => row.invitationRequested)).toBe(true)
  expect(context.snapshots).toHaveLength(3)
})

test("preview makes no creations, invitations or ledger writes", async () => {
  const context = new BatchFixture()
  const rows = await runSponsorshipBatch(
    {
      month: "2026-12",
      candidates: [candidate(1), candidate(2)],
      operation: "preview",
    },
    context,
  )
  expect(rows.every((row) => row.outcome === "ready")).toBe(true)
  expect(context.sends).toBe(0)
  expect(context.creates).toBe(0)
  expect(
    [...context.ledgers.values()].every((ledger) => ledger.record === null),
  ).toBe(true)
})

test("paid and existing invoices are skipped on rerun", async () => {
  const context = new BatchFixture(),
    candidates = [candidate(1), candidate(2)]
  await runSponsorshipBatch(
    { month: "2026-12", candidates, operation: "send_invoices" },
    context,
  )
  context.expenses[0].status = "PAID"
  const rows = await runSponsorshipBatch(
    { month: "2026-12", candidates, operation: "send_invoices" },
    context,
  )
  expect(rows.map((row) => row.outcome)).toEqual(["paid", "existing"])
  expect(context.creates).toBe(2)
})

test("an edited amount is used before the first invoice, but never silently replaces an existing one", async () => {
  const context = new BatchFixture()
  await runSponsorshipBatch(
    {
      month: "2026-12",
      candidates: [candidate(1, 12345)],
      operation: "send_invoices",
    },
    context,
  )
  const rows = await runSponsorshipBatch(
    {
      month: "2026-12",
      candidates: [candidate(1, 13500)],
      operation: "send_invoices",
    },
    context,
  )
  expect(context.expenses[0].amountCents).toBe(12345)
  expect(rows[0].outcome).toBe("blocked")
  expect(rows[0].reason).toContain("differs from a previous attempt")
  expect(context.creates).toBe(1)
})

test("a partial failure preserves successes and continues with other eligible rows", async () => {
  const context = new BatchFixture()
  context.failPayee = "payee-2"
  const rows = await runSponsorshipBatch(
    {
      month: "2026-12",
      candidates: [candidate(1), candidate(2), candidate(3)],
      operation: "send_invoices",
    },
    context,
  )
  expect(rows.map((row) => row.outcome)).toEqual([
    "created",
    "blocked",
    "created",
  ])
  expect(context.ledger(2).record?.state).toBe("reserved")
  const second = await runSponsorshipBatch(
    {
      month: "2026-12",
      candidates: [candidate(1), candidate(2), candidate(3)],
      operation: "send_invoices",
    },
    context,
  )
  expect(second.map((row) => row.outcome)).toEqual([
    "existing",
    "blocked",
    "existing",
  ])
  expect(context.creates).toBe(2)
})

test("a timeout after creation is reconciled without a duplicate invitation", async () => {
  const context = new BatchFixture()
  context.uncertainPayee = "payee-1"
  expect(
    (
      await runSponsorshipBatch(
        {
          month: "2026-12",
          candidates: [candidate(1)],
          operation: "send_invoices",
        },
        context,
      )
    )[0].outcome,
  ).toBe("blocked")
  const rows = await runSponsorshipBatch(
    {
      month: "2026-12",
      candidates: [candidate(1)],
      operation: "send_invoices",
    },
    context,
  )
  expect(rows[0].outcome).toBe("existing")
  expect(context.creates).toBe(1)
  expect(context.ledger(1).record?.expenseId).toBe("expense-1")
})

test("a CSV change between recipients stops the remaining writes", async () => {
  const context = new BatchFixture()
  context.changeAfterCreates = 1
  const rows = await runSponsorshipBatch(
    {
      month: "2026-12",
      candidates: [candidate(1), candidate(2)],
      operation: "send_invoices",
    },
    context,
  )
  expect(rows.map((row) => row.outcome)).toEqual(["created", "blocked"])
  expect(context.creates).toBe(1)
})

test("duplicate identities or wrong contribution months fail before any sending", async () => {
  const context = new BatchFixture()
  await expect(
    runSponsorshipBatch(
      {
        month: "2026-12",
        candidates: [candidate(1), candidate(1)],
        operation: "send_invoices",
      },
      context,
    ),
  ).rejects.toThrow("Conflicting")
  await expect(
    runSponsorshipBatch(
      {
        month: "2027-01",
        candidates: [candidate(1)],
        operation: "send_invoices",
      },
      context,
    ),
  ).rejects.toThrow("Conflicting")
  expect(context.creates).toBe(0)
})

test("older period payments do not settle the selected month, and unassigned expenses block", async () => {
  const context = new BatchFixture()
  context.expenses = [
    {
      id: "older",
      legacyId: 99,
      status: "PAID",
      reference: "tscircuit-contributors:github:1:sponsorship:2026-10",
      payeeId: "payee-1",
      amountCents: 7000,
      currency: "USD",
    },
  ]
  expect(
    (
      await runSponsorshipBatch(
        { month: "2026-12", candidates: [candidate(1)], operation: "preview" },
        context,
      )
    )[0].outcome,
  ).toBe("ready")
  context.expenses[0].reference = null
  const rows = await runSponsorshipBatch(
    {
      month: "2026-12",
      candidates: [candidate(1)],
      operation: "send_invoices",
    },
    context,
  )
  expect(rows[0].outcome).toBe("blocked")
  expect(context.creates).toBe(0)
  expect(
    renderSponsorshipBatch({
      month: "2026-12",
      operation: "send_invoices",
      csvSha256: "sha",
      rows,
    }),
  ).toContain("does not approve expenses or transfer money")
})

test("an overpaid period expense is blocked before being classified as paid", async () => {
  const context = new BatchFixture()
  context.expenses = [
    {
      id: "overpaid",
      legacyId: 99,
      status: "PAID",
      reference: candidate(1).plan.reference,
      payeeId: "payee-1",
      amountCents: 15000,
      currency: "USD",
    },
  ]
  for (const operation of ["preview", "send_invoices"] as const) {
    const rows = await runSponsorshipBatch(
      {
        month: "2026-12",
        candidates: [candidate(1, 10000)],
        operation,
      },
      context,
    )
    expect(rows[0].outcome).toBe("blocked")
    expect(rows[0].reason).toContain("amount differs")
  }
  expect(context.sends).toBe(0)
  expect(context.creates).toBe(0)
})
