import { expect, test } from "bun:test"
import fs from "node:fs"
import { getContributionStarRatingFromAttributes } from "../lib/ai-stuff/getConstributionStarRatingFromAttributes"
import { pr_attribute_schema } from "../lib/ai-stuff/pr-attributes"
import { loadPrAnalysis } from "../lib/data-processing/storePrAnalysis"
import { getContributorScore } from "../lib/scoring/getContributorScore"
import {
  parseProfiles,
  parseSponsorshipCsv,
} from "../lib/sponsorship-profile-matching"
import type { ContributorStats } from "../lib/types"
import {
  calculateSponsorship,
  getFullWeeksForMonth,
} from "../scripts/generate-sponsorship-csv"

for (const month of [9, 10]) {
  test(`2026-${month} CSV reproduces from committed PR assessments and reviews`, () => {
    const profiles = parseProfiles(
      fs.readFileSync("sponsorship-profiles.json", "utf8"),
    )
    const monthLabel = `2026-${String(month).padStart(2, "0")}`
    const csv = parseSponsorshipCsv(
      fs.readFileSync(`sponsorships/${monthLabel}.csv`, "utf8"),
    )
    const weeks = getFullWeeksForMonth(
      2026,
      month,
      new Date("2026-12-01T00:00:00Z"),
    )
    expect(weeks).toHaveLength(4)
    const recalculatedWeeks = weeks.map((week) => {
      const weekLabel = week.weekStartDate.toISOString().slice(0, 10)
      const prs = loadPrAnalysis(weekLabel)
      const stats: Record<string, ContributorStats> = JSON.parse(
        fs.readFileSync(week.filePath, "utf8"),
      )
      for (const row of csv) {
        const contributorPRs = prs.filter(
          (pr) => pr.contributor === row.username,
        )
        for (const pr of contributorPRs) {
          expect(pr_attribute_schema.safeParse(pr).success).toBe(true)
          expect(pr.evaluation_evidence).toBeTruthy()
          expect(pr.evaluation_model).toBe("gpt-4o-mini")
          expect(pr.evaluation_head_sha).toMatch(/^[a-f0-9]{40}$/)
          expect(
            getContributionStarRatingFromAttributes({
              attributes: pr,
              repo: pr.repo,
              manualStarRating: pr.manualStarRating,
            }),
          ).toBe(pr.starRating)
        }
        // The normal overview renderer scores contributors with authored PRs.
        // Review-only weeks retain their existing overview entry.
        if (contributorPRs.length === 0) continue
        expect(stats[row.username]).toBeDefined()
        const score = getContributorScore({
          contributorPRs,
          contributorStats: stats[row.username],
          contributor: row.username,
        }).score
        expect(score).toBe(stats[row.username].score ?? 0)
        stats[row.username].score = score
      }
      return { ...week, contributorStatsByLogin: stats }
    })
    const amounts = calculateSponsorship(recalculatedWeeks)
      .filter((row) => profiles.get(row.username.toLowerCase()))
      .map((row) => ({ username: row.username, amountCents: row.amount * 100 }))
      .sort((first, second) => first.username.localeCompare(second.username))
    expect(amounts).toEqual(
      csv
        .map(({ username, amountCents }) => ({ username, amountCents }))
        .sort((first, second) => first.username.localeCompare(second.username)),
    )
  })
}
