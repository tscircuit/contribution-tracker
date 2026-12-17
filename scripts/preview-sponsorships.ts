import fs from "node:fs"
import { createHash } from "node:crypto"
import {
  collectiveQuery,
  listAuthenticatedExpenses,
} from "./send-selected-sponsorship"
import {
  buildSponsorshipPreview,
  renderSponsorshipPreview,
} from "../lib/sponsorship-preview"
import {
  MATCHING_MONTH,
  parseSponsorshipCsv,
} from "../lib/sponsorship-profile-matching"

async function main() {
  if (!process.env.OPENCOLLECTIVE_TOKEN)
    throw new Error(
      "Existing OPENCOLLECTIVE_TOKEN is required for complete expense visibility",
    )
  const source = fs.readFileSync(`sponsorships/${MATCHING_MONTH}.csv`, "utf8")
  const profileSource = fs.readFileSync("sponsorship-profiles.json", "utf8")
  const directory = `sponsorship-matches/${MATCHING_MONTH}`
  const exclusions = JSON.parse(
    fs.readFileSync("sponsorship-expense-exclusions.json", "utf8"),
  )
  const preview = await buildSponsorshipPreview(
    {
      sponsorships: parseSponsorshipCsv(source),
      reviewedExclusions: [
        ...exclusions.excludedTestExpenses,
        ...(exclusions.excludedPriorExpenses ?? []),
      ],
      matching: JSON.parse(
        fs.readFileSync(`${directory}/matches.json`, "utf8"),
      ),
      sourceSha256: createHash("sha256").update(source).digest("hex"),
      profilesSha256: createHash("sha256").update(profileSource).digest("hex"),
    },
    { query: collectiveQuery, listExpenses: listAuthenticatedExpenses },
  )
  const summary = renderSponsorshipPreview(preview)
  fs.writeFileSync(
    `${directory}/preview.json`,
    JSON.stringify(preview, null, 2) + "\n",
  )
  fs.writeFileSync(`${directory}/summary.md`, summary)
  if (process.env.GITHUB_STEP_SUMMARY)
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary)
  console.log(summary)
}
if (import.meta.main)
  main().catch((error) => {
    console.error(error.message)
    process.exitCode = 1
  })
