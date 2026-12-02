import {
  HIGH_SCORE_TIERS,
  MAINTAINER_BASE,
  MAX_STAR_TIERS,
  MEDIAN_STAR_TIERS,
  MIN_STAR_TIERS,
  MONTHLY_SPONSORSHIP_CAP,
  MONTHLY_SPONSORSHIP_CAP_EXCEPTIONS,
} from "../scoring/getSponsorshipAmount"

export const generateSponsorshipExplanationMarkdown = () => {
  let markdown = "# Sponsorship Calculation Explanation\n\n"
  markdown +=
    "This document explains how contribution points, scores, and sponsorship tiers are calculated. It exists outside the weekly overview so the contribution summary stays focused on work completed.\n\n"

  markdown += `## Monthly cap\n\nSponsorships are capped at **$${MONTHLY_SPONSORSHIP_CAP} per contributor per month** after applying the existing payment tiers and maintainer bonus. A cap is a maximum, not a guaranteed payout.\n\n`
  for (const [username, cap] of Object.entries(
    MONTHLY_SPONSORSHIP_CAP_EXCEPTIONS,
  )) {
    markdown += `- \`${username}\`: **$${cap} per month**.\n`
  }
  markdown += "\n## PR stars and contribution points\n\n"
  markdown +=
    "PR stars measure an individual contribution. Weekly sponsorship stars summarize a contributor's weekly score; they are a separate calculation.\n\n"
  markdown +=
    "| PR classification | Points before weekly limits |\n|---|---:|\n| No-credit work | 0 |\n"
  for (const stars of [0, 1, 2, 3, 4, 5]) {
    markdown += `| ${stars} stars${stars === 0 ? " (useful contribution)" : stars >= 4 ? " (staff-assigned only)" : ""} | ${2 ** (stars - 1)} |\n`
  }
  markdown +=
    "\nOnly the first 12 one-star PRs per contributor per week earn PR points. No-credit work is skipped entirely; it does not receive the 0.5 points of useful zero-star work.\n\n"
  markdown += "## What earns credit\n\n"
  markdown +=
    "- **Production improvements:** a useful implementation fix or feature earns credit based on demonstrated impact. A narrow UI, metadata, paint-order or geometry fix is not automatically a major contribution.\n"
  markdown +=
    "- **Major work:** broad, substantial algorithm/capability improvements or systemic critical fixes need meaningful regression protection. Good tests support the impact assessment; their presence does not by itself make a small fix major.\n"
  markdown +=
    "- **Bug reproductions:** an actionable, runnable case with expected-versus-actual behavior and relevant assertions can earn credit without fixing the bug. Two stars is the ceiling, not a guaranteed rating. Applicable snapshots should demonstrate the reported failure.\n"
  markdown +=
    "- **Documentation, test maintenance and CI repairs:** genuine useful repairs earn at most one star. Implementation fixes accompanied by tests are assessed as implementation work.\n\n"
  markdown += "## What receives no credit\n\n"
  markdown +=
    "- Dependency/version adoption, including useful upstream integrations with accompanying snapshot refreshes but no new implementation in this repository.\n"
  markdown +=
    "- Sponsorship/payment bookkeeping, including adding a name or payout-profile link.\n"
  markdown +=
    "- Demonstrated no-ops or duplicate work already credited elsewhere. Similar titles alone do not prove duplication.\n"
  markdown +=
    "- Trivial cosmetic churn, assertion-free tests, unrelated snapshot changes, or copied fixtures with no meaningful diagnostic case. Genuine regression tests and build repairs are assessed separately.\n\n"
  markdown += "## Evidence and reductions\n\n"
  markdown +=
    "Explain the behavior before and after the change in the PR. Include a focused assertion that exercises the claimed fix or reproduction. Specific demonstrated existing coverage counts; a generic build/typecheck success or an unsupported tests-pass claim is not regression evidence.\n\n"
  markdown +=
    "For visible layout or appearance changes, include relevant automated visual snapshot assertions and their artifacts. Matching filenames, bare fixtures, manual screenshots or unrelated snapshots do not prove coverage. Nonvisual parsing, schema, error-handling and performance fixes can use suitable assertions without screenshots. The evaluator does not visually inspect image payloads.\n\n"
  markdown +=
    "When required regression coverage or relevant visual snapshots are not demonstrated, reduce the rating by **one star level**, not one point. Missing both produces one reduction, not two. Examples: 3 → 2 stars changes 4 → 2 points; 2 → 1 changes 2 → 1 point; 1 → 0 changes 1 → 0.5 points for otherwise useful work. No-credit work remains zero.\n\n"
  markdown +=
    "A missing implementation fix is not a test gap for a standalone reproduction. Neither working in the core repository nor adding a regression test gives an extra impact multiplier.\n\n"
  markdown += "## Review points and where scores are recorded\n\n"
  markdown +=
    "Eligible merged PRs are scored in their reporting week; opening or closing an unmerged PR is not a merged contribution. Weekly scores combine eligible PR points with the existing distinct-PR review credit: up to one review point for non-maintainers and up to 15 for maintainers. Scores are computed by `lib/scoring/getContributorScore.ts`; individual PR ratings and evidence are saved in `pr-analysis`, and weekly scores appear in `contribution-overviews` and on contributions.tscircuit.com. Merely opening a PR or adding a name to a sponsorship list does not earn PR points.\n\n"

  markdown +=
    "Staff and contributors marked ineligible for sponsorship are omitted from sponsorship payouts. A missing Open Collective profile does not erase contribution points, but a valid payout profile is needed for the Open Collective payment workflow.\n\n"

  markdown += "## Scoring & Sponsorship System\n\n"
  markdown += "### Overview\n\n"
  markdown +=
    "PRs are analyzed by AI and assigned a **star rating (0-3 stars)**. 4 and 5 star ratings can only be manually assigned by staff. Weekly scores use `2^(starRating - 1)` per PR, with 1-star PRs capped at 12 per week, plus review points.\n\n"

  markdown +=
    "Dependency/version adoption, payment bookkeeping, demonstrated no-ops and trivial maintenance receive zero points. A useful zero-star contribution receives 0.5 points. Genuine documentation/test/CI-only repairs receive at most one star; standalone reproductions receive at most two. Missing applicable regression or visual snapshot evidence reduces the rating by one level. Nonvisual changes do not require screenshots. Neither core-repository membership nor adding regression coverage multiplies impact.\n\n"
  markdown +=
    "Diff filtering only organizes and shortens model input. Filenames, extensions and matching snapshot names do not establish implementation changes or test quality. The evaluation assesses changed behavior and specific assertions.\n\n"

  markdown += "### Weekly Score → Star String\n\n"
  markdown += "| Score Range | Star String | Count Value |\n"
  markdown += "|------------|-------------|-------------|\n"
  markdown += "| 0-3 | (empty) | 0 stars |\n"
  markdown += "| 4-10 | ⭐ | 1 star |\n"
  markdown += "| 11-49 | ⭐⭐ | 2 stars |\n"
  markdown += "| 50-81 | ⭐⭐⭐ | 3 stars |\n"
  markdown += "| 82-121 | 👑 | 1 crown |\n"
  markdown += "| 122-161 | 👑👑 | 2 crowns |\n"
  markdown += "| 162+ | 👑👑👑 | 3 crowns |\n\n"
  markdown += "> Crowns count as 3 stars for sponsorship.\n\n"

  markdown += "### Monthly Sponsorship Calculation\n\n"
  markdown +=
    "The sponsorship system calculates monthly payments based on your **weekly star counts** over the complete weeks in that month (typically 4-5 reporting weeks). `getFullWeeksForMonth` selects complete weeks whose recorded end date falls in the month; this is not a strict calendar-month grouping of individual PR merge dates.\n\n"

  markdown += "**Step 1: Collect Weekly Stars**\n"
  markdown += "- All complete weeks in the month are analyzed\n"
  markdown +=
    "- For sponsorship only, each week's raw score is converted to a numeric star count (⭐ = 1 star, ⭐⭐⭐ = 3 stars) using maintainer-level adjusted score thresholds; when score is unavailable, the saved star string is used\n"
  markdown +=
    "- Example: `[2, 2, 2, 1, 0]` means 2 stars in week 1, 2 stars in week 2, etc.\n\n"

  markdown += "**Sponsorship-only score threshold multipliers**\n"
  markdown +=
    "(These do not change weekly score displays or contribution overview tables.)\n"
  markdown +=
    "See the latest multiplier mapping in code: [`MAINTAINER_SPONSORSHIP_SCORE_MULTIPLIER`](https://github.com/tscircuit/contribution-tracker/blob/main/lib/scoring/getSponsorshipAmount.ts).\n\n"

  markdown += "**Step 2: Calculate Metrics**\n"
  markdown += "- **Median stars**: The median value of all weekly star counts\n"
  markdown += "- **Min stars**: The minimum weekly star count\n"
  markdown += "- **Max stars**: The maximum weekly star count\n"
  markdown +=
    "- **High score**: The maximum raw weekly score (0-162+ range from the scoring table) from any week in the month\n\n"

  markdown += "**Step 3: Determine Base Amount**\n"
  markdown +=
    "The intermediate base amount is calculated based on these metrics (checked in order). The final monthly cap still applies, even where an intermediate tier or maintainer bonus exceeds it:\n\n"

  markdown += "| Condition | Base Amount |\n"
  markdown += "|-----------|-------------|\n"
  MIN_STAR_TIERS.forEach((tier) => {
    markdown += `| \`minStarCount >= ${tier.threshold}\` | **$${tier.amount}** |\n`
  })
  MEDIAN_STAR_TIERS.forEach((tier) => {
    markdown += `| \`medianStars >= ${tier.threshold}\` | **$${tier.amount}** |\n`
  })
  MAX_STAR_TIERS.forEach((tier) => {
    markdown += `| \`maxStarCount >= ${tier.threshold}\` | **$${tier.amount}** |\n`
  })
  HIGH_SCORE_TIERS.forEach((tier) => {
    markdown += `| \`highScore >= ${tier.threshold}\` (and all stars = 0) | **$${tier.amount}** |\n`
  })
  markdown += "\n"

  markdown += "| Maintainer Level | Monthly Bonus |\n"
  markdown += "|------------------|---------------|\n"
  Object.entries(MAINTAINER_BASE).forEach(([_, value], index) => {
    const level = index + 1
    markdown += `| Level ${level} | **$${value}** |\n`
  })
  markdown += "\n"

  markdown += `**Final Amount** = min(Base Amount + Maintainer Bonus, monthly cap). The default monthly cap is **$${MONTHLY_SPONSORSHIP_CAP}**.\n\n`
  for (const [username, cap] of Object.entries(
    MONTHLY_SPONSORSHIP_CAP_EXCEPTIONS,
  )) {
    markdown += `- \`${username}\`: **$${cap}** monthly cap.\n`
  }
  markdown += "\n## Historical reproducibility\n\n"
  markdown +=
    "Reviewed assessments are stored in the existing `pr-analysis` weekly JSON files, with their evidence, source commit SHA and model where available. Weekly scores and Markdown in `contribution-overviews` are rebuilt from those assessments with the normal scoring and rendering functions. Monthly amounts use `getFullWeeksForMonth` and `calculateSponsorship`; no proportional formula or separate exporter is used. The reviewed CSV scope includes contributors with registered Open Collective profiles. The standard exporter can also list contributors without profiles.\n\n"
  markdown +=
    "The September and October 2026 assessments were freshly evaluated with the current rules after removing filename-based scoring overrides, using gpt-4o-mini without image payloads or cached model responses. Regression tests recompute their ratings, weekly scores and monthly amounts from committed records and compare them with the CSVs. Gross sponsorship amounts must still be reconciled against previous payments before sending expenses.\n"

  return markdown
}
