import { FIRST_PRODUCTION_PAYOUT_MONTH } from "./sponsorship-payout-policy"

export function sponsorshipMonthOptions({
  filenames,
  now = new Date(),
}: { filenames: string[]; now?: Date }) {
  const currentMonth = now.toISOString().slice(0, 7)
  const months = filenames
    .filter((filename) => /^\d{4}-(0[1-9]|1[0-2])\.csv$/.test(filename))
    .map((filename) => filename.slice(0, 7))
    .filter(
      (month) => month >= FIRST_PRODUCTION_PAYOUT_MONTH && month < currentMonth,
    )
  return ["latest", ...Array.from(new Set(months)).sort().reverse().slice(0, 6)]
}

export function updateSponsorshipMonthOptions({
  workflow,
  options,
}: { workflow: string; options: string[] }) {
  const block =
    /        # BEGIN GENERATED PAYOUT MONTHS\n[\s\S]*?        # END GENERATED PAYOUT MONTHS/g
  if ([...workflow.matchAll(block)].length !== 1)
    throw new Error("Expected exactly one generated payout month options block")
  if (
    options[0] !== "latest" ||
    options.some(
      (month) => month !== "latest" && !/^\d{4}-(0[1-9]|1[0-2])$/.test(month),
    )
  )
    throw new Error("Invalid payout dropdown options")
  return workflow.replace(
    block,
    [
      "        # BEGIN GENERATED PAYOUT MONTHS",
      "        options:",
      ...options.map((month) => `          - ${month}`),
      "        # END GENERATED PAYOUT MONTHS",
    ].join("\n"),
  )
}
