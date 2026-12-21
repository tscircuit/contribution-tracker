import fs from "node:fs"
import {
  assertProductionPayoutAccess,
  readPayoutSnapshot,
} from "../lib/sponsorship-payout-runtime"

async function main() {
  await assertProductionPayoutAccess()
  const operation = process.env.SPONSORSHIP_OPERATION
  if (operation !== "preview" && operation !== "send_invoices")
    throw new Error("Choose preview or send_invoices")
  const snapshot = readPayoutSnapshot({ month: process.env.SPONSORSHIP_MONTH })
  for (const [name, digest] of [
    ["SPONSORSHIP_EXPECTED_CSV_SHA256", snapshot.csvSha256],
    ["SPONSORSHIP_EXPECTED_PROFILES_SHA256", snapshot.profilesSha256],
    ["SPONSORSHIP_EXPECTED_EXCLUSIONS_SHA256", snapshot.exclusionsSha256],
  ]) {
    if (process.env[name] && process.env[name] !== digest)
      throw new Error(
        "The payout sources differ from the CSV reviewed before approval; start a new run",
      )
  }
  const directory = `sponsorship-payouts/${snapshot.month}`
  fs.mkdirSync(directory, { recursive: true })
  fs.writeFileSync(
    `${directory}/manifest.json`,
    JSON.stringify(
      {
        month: snapshot.month,
        operation,
        commit: process.env.GITHUB_SHA,
        csvSha256: snapshot.csvSha256,
        profilesSha256: snapshot.profilesSha256,
        exclusionsSha256: snapshot.exclusionsSha256,
        weekStarts: snapshot.weekStarts,
        sponsorships: snapshot.sponsorships,
      },
      null,
      2,
    ) + "\n",
  )
  if (process.env.GITHUB_OUTPUT)
    fs.appendFileSync(
      process.env.GITHUB_OUTPUT,
      `month=${snapshot.month}\ncsv_sha256=${snapshot.csvSha256}\nprofiles_sha256=${snapshot.profilesSha256}\nexclusions_sha256=${snapshot.exclusionsSha256}\n`,
    )
  const summary = `# Sponsorship source — ${snapshot.month}\n\nReading current committed CSV values from \`${snapshot.csvPath}\` at \`${process.env.GITHUB_SHA}\`.\n\n${snapshot.sponsorships.length} contributors; $${(snapshot.sponsorships.reduce((sum, row) => sum + row.amountCents, 0) / 100).toFixed(2)} USD.\n\nOperation: **${operation}**. Full expense reconciliation follows before any creation.\n\n| Contributor | CSV amount (USD) |\n| --- | ---: |\n${snapshot.sponsorships.map((row) => `| ${row.username} | $${(row.amountCents / 100).toFixed(2)} |`).join("\n")}\n`
  fs.writeFileSync(`${directory}/summary.md`, summary)
  if (process.env.GITHUB_STEP_SUMMARY)
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary)
}
if (import.meta.main)
  main().catch((error) => {
    console.error(error.message)
    process.exitCode = 1
  })
