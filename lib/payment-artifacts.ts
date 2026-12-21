// November 2026 is intentionally skipped; later monthly CSVs can be generated normally.
export function arePaymentArtifactsDisabled(
  year: number,
  month: number,
): boolean {
  return year === 2026 && month === 11
}
