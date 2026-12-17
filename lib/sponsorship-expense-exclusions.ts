import type { SendExpense } from "./sponsorship-expense-send"

export interface ReviewedExpenseExclusion {
  id: string
  amountCents: number
  currency: string
  payeeId: string
  reason: string
  month: string
}

export function reviewedExpenseExclusionsForMonth({
  entries,
  month,
  payeeId,
}: {
  entries: ReviewedExpenseExclusion[]
  month: string
  payeeId: string
}) {
  return entries.filter(
    (entry) => entry.month === month && entry.payeeId === payeeId,
  )
}

export function verifyReviewedExpenseExclusions({
  expenses,
  exclusions,
  month,
}: {
  expenses: SendExpense[]
  exclusions: ReviewedExpenseExclusion[]
  month: string
}) {
  const seen = new Set<string>()
  for (const excluded of exclusions) {
    const existing = expenses.find((expense) => expense.id === excluded.id)
    if (
      seen.has(excluded.id) ||
      !existing ||
      existing.status !== "PAID" ||
      existing.payeeId !== excluded.payeeId ||
      existing.amountCents !== excluded.amountCents ||
      existing.currency !== excluded.currency ||
      excluded.month !== month
    )
      throw new Error(
        "Reviewed prior expense changed or is hidden; reconcile before sending",
      )
    const reference = existing.reference?.toLowerCase() ?? ""
    if (
      reference.includes(`:sponsorship:${month}`) ||
      reference.startsWith(`tscircuit-${month}-`)
    )
      throw new Error(
        "A current-period expense cannot be excluded as a prior payment",
      )
    seen.add(excluded.id)
  }
}
