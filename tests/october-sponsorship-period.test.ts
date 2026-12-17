import { expect, test } from "bun:test"
import path from "node:path"
import fs from "node:fs"
import {
  MATCHING_MONTH,
  MATCHING_WEEK_STARTS,
} from "../lib/sponsorship-profile-matching"
import { getFullWeeksForMonth } from "../scripts/generate-sponsorship-csv"
import { auditedPaymentStatus } from "../lib/audited-sponsorship-preview"
import { reviewedExpenseExclusionsForMonth } from "../lib/sponsorship-expense-exclusions"
import type { SendExpense } from "../lib/sponsorship-expense-send"

const contributor = {
  username: "example",
  githubId: 123,
  payeeId: "payee",
  amountCents: 7000,
}
function expense(overrides: Partial<SendExpense> = {}): SendExpense {
  return {
    id: "expense",
    legacyId: 1,
    status: "PAID",
    reference: "tscircuit-contributors:github:123:sponsorship:2026-10",
    payeeId: "payee",
    amountCents: 7000,
    currency: "USD",
    ...overrides,
  }
}

test("October uses the same four reporting weeks as the normal monthly calculator", () => {
  expect(MATCHING_MONTH).toBe("2026-10")
  expect(Array.from<string>(MATCHING_WEEK_STARTS).sort()).toEqual(
    getFullWeeksForMonth(2026, 10, new Date("2026-12-01T00:00:00Z"))
      .map((week) => path.basename(week.filePath, ".json"))
      .sort(),
  )
  expect(MATCHING_WEEK_STARTS).toContain("2026-09-29")
  expect(MATCHING_WEEK_STARTS).not.toContain("2026-10-27")
})

test("a September payment does not settle October", () => {
  const status = auditedPaymentStatus({
    ...contributor,
    expenses: [
      expense({
        reference: "tscircuit-contributors:github:123:sponsorship:2026-09",
      }),
    ],
  })
  expect(status.status).toBe("unpaid")
  expect(status.paidCents).toBe(0)
  expect(status.remainingCents).toBe(7000)
})

test("an October payment settles October independently of payment date", () => {
  expect(
    auditedPaymentStatus({ ...contributor, expenses: [expense()] }).status,
  ).toBe("paid")
  expect(
    auditedPaymentStatus({
      ...contributor,
      expenses: [expense({ reference: "tscircuit-2026-10-example" })],
    }).status,
  ).toBe("paid")
})

test("an October draft blocks another invoice", () => {
  expect(
    auditedPaymentStatus({
      ...contributor,
      expenses: [expense({ status: "DRAFT" })],
    }).status,
  ).toBe("existing-expense-do-not-resend")
})

test("the one-time September test-expense exclusions cannot carry into October", () => {
  const { excludedTestExpenses } = JSON.parse(
    fs.readFileSync("sponsorship-expense-exclusions.json", "utf8"),
  )
  expect(excludedTestExpenses.length).toBeGreaterThan(0)
  for (const entry of excludedTestExpenses) {
    expect(
      reviewedExpenseExclusionsForMonth({
        entries: excludedTestExpenses,
        month: "2026-09",
        payeeId: entry.payeeId,
      }),
    ).toContainEqual(entry)
    expect(
      reviewedExpenseExclusionsForMonth({
        entries: excludedTestExpenses,
        month: MATCHING_MONTH,
        payeeId: entry.payeeId,
      }),
    ).toEqual([])
  }
})
