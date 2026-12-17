import { expect, test } from "bun:test"
import {
  reviewedExpenseExclusionsForMonth,
  verifyReviewedExpenseExclusions,
  type ReviewedExpenseExclusion,
} from "../lib/sponsorship-expense-exclusions"
import type { SendExpense } from "../lib/sponsorship-expense-send"

const exclusion: ReviewedExpenseExclusion = {
  id: "old",
  payeeId: "recipient",
  amountCents: 1000,
  currency: "USD",
  month: "2026-10",
  reason: "Confirmed as prior-period payment",
}
const paidExpense: SendExpense = {
  id: "old",
  legacyId: 1,
  status: "PAID",
  reference: null,
  payeeId: "recipient",
  amountCents: 1000,
  currency: "USD",
}

test("a reviewed exclusion applies only to its payee and contribution month", () => {
  expect(
    reviewedExpenseExclusionsForMonth({
      entries: [exclusion],
      month: "2026-10",
      payeeId: "recipient",
    }),
  ).toEqual([exclusion])
  expect(
    reviewedExpenseExclusionsForMonth({
      entries: [exclusion],
      month: "2026-11",
      payeeId: "recipient",
    }),
  ).toEqual([])
  expect(
    reviewedExpenseExclusionsForMonth({
      entries: [exclusion],
      month: "2026-10",
      payeeId: "different",
    }),
  ).toEqual([])
})

test("only the exact paid expense identity and amount may be excluded", () => {
  expect(() =>
    verifyReviewedExpenseExclusions({
      expenses: [paidExpense],
      exclusions: [exclusion],
      month: "2026-10",
    }),
  ).not.toThrow()
  for (const overrides of [
    { status: "DRAFT" },
    { payeeId: "different" },
    { amountCents: 900 },
    { currency: "EUR" },
    { id: "different" },
  ]) {
    expect(() =>
      verifyReviewedExpenseExclusions({
        expenses: [{ ...paidExpense, ...overrides }],
        exclusions: [exclusion],
        month: "2026-10",
      }),
    ).toThrow("changed or is hidden")
  }
})

test("an expense assigned to October cannot be excluded to bypass duplicate protection", () => {
  for (const reference of [
    "tscircuit-contributors:github:123:sponsorship:2026-10",
    "tscircuit-2026-10-example",
  ]) {
    expect(() =>
      verifyReviewedExpenseExclusions({
        expenses: [{ ...paidExpense, reference }],
        exclusions: [exclusion],
        month: "2026-10",
      }),
    ).toThrow("current-period expense")
  }
})

test("missing evidence, duplicate entries and wrong-month exclusions stop reconciliation", () => {
  expect(() =>
    verifyReviewedExpenseExclusions({
      expenses: [],
      exclusions: [exclusion],
      month: "2026-10",
    }),
  ).toThrow()
  expect(() =>
    verifyReviewedExpenseExclusions({
      expenses: [paidExpense],
      exclusions: [exclusion, exclusion],
      month: "2026-10",
    }),
  ).toThrow()
  expect(() =>
    verifyReviewedExpenseExclusions({
      expenses: [paidExpense],
      exclusions: [exclusion],
      month: "2026-11",
    }),
  ).toThrow()
})
