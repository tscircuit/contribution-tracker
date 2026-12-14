interface ReviewedTestExpense {
  id: string
  amountCents: number
  currency: string
  payeeId: string
  reason: string
  month: string
}

export function reviewedTestExpensesForMonth({
  entries,
  month,
  payeeId,
}: {
  entries: ReviewedTestExpense[]
  month: string
  payeeId: string
}) {
  return entries.filter(
    (entry) => entry.month === month && entry.payeeId === payeeId,
  )
}
