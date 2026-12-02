# Sponsorship Calculation Explanation

This document explains how contribution points, scores, and sponsorship tiers are calculated. It exists outside the weekly overview so the contribution summary stays focused on work completed.

## Monthly cap

Sponsorships are capped at **$200 per contributor per month** after applying the existing payment tiers and maintainer bonus. A cap is a maximum, not a guaranteed payout.

- `mohan-bee`: **$300 per month**.

## PR stars and contribution points

PR stars measure an individual contribution. Weekly sponsorship stars summarize a contributor's weekly score; they are a separate calculation.

| PR classification | Points before weekly limits |
|---|---:|
| No-credit work | 0 |
| 0 stars (useful contribution) | 0.5 |
| 1 stars | 1 |
| 2 stars | 2 |
| 3 stars | 4 |
| 4 stars (staff-assigned only) | 8 |
| 5 stars (staff-assigned only) | 16 |

Only the first 12 one-star PRs per contributor per week earn PR points. No-credit work is skipped entirely; it does not receive the 0.5 points of useful zero-star work.

## What earns credit

- **Production improvements:** a useful implementation fix or feature earns credit based on demonstrated impact. A narrow UI, metadata, paint-order or geometry fix is not automatically a major contribution.
- **Major work:** broad, substantial algorithm/capability improvements or systemic critical fixes need meaningful regression protection. Good tests support the impact assessment; their presence does not by itself make a small fix major.
- **Bug reproductions:** an actionable, runnable case with expected-versus-actual behavior and relevant assertions can earn credit without fixing the bug. Two stars is the ceiling, not a guaranteed rating. Applicable snapshots should demonstrate the reported failure.
- **Documentation, test maintenance and CI repairs:** genuine useful repairs earn at most one star. Implementation fixes accompanied by tests are assessed as implementation work.

## What receives no credit

- Dependency/version adoption, including useful upstream integrations with accompanying snapshot refreshes but no new implementation in this repository.
- Sponsorship/payment bookkeeping, including adding a name or payout-profile link.
- Demonstrated no-ops or duplicate work already credited elsewhere. Similar titles alone do not prove duplication.
- Trivial cosmetic churn, assertion-free tests, unrelated snapshot changes, or copied fixtures with no meaningful diagnostic case. Genuine regression tests and build repairs are assessed separately.

## Evidence and reductions

Explain the behavior before and after the change in the PR. Include a focused assertion that exercises the claimed fix or reproduction. Specific demonstrated existing coverage counts; a generic build/typecheck success or an unsupported tests-pass claim is not regression evidence.

For visible layout or appearance changes, include relevant automated visual snapshot assertions and their artifacts. Matching filenames, bare fixtures, manual screenshots or unrelated snapshots do not prove coverage. Nonvisual parsing, schema, error-handling and performance fixes can use suitable assertions without screenshots. The evaluator does not visually inspect image payloads.

When required regression coverage or relevant visual snapshots are not demonstrated, reduce the rating by **one star level**, not one point. Missing both produces one reduction, not two. Examples: 3 → 2 stars changes 4 → 2 points; 2 → 1 changes 2 → 1 point; 1 → 0 changes 1 → 0.5 points for otherwise useful work. No-credit work remains zero.

A missing implementation fix is not a test gap for a standalone reproduction. Neither working in the core repository nor adding a regression test gives an extra impact multiplier.

## Review points and where scores are recorded

Eligible merged PRs are scored in their reporting week; opening or closing an unmerged PR is not a merged contribution. Weekly scores combine eligible PR points with the existing distinct-PR review credit: up to one review point for non-maintainers and up to 15 for maintainers. Scores are computed by `lib/scoring/getContributorScore.ts`; individual PR ratings and evidence are saved in `pr-analysis`, and weekly scores appear in `contribution-overviews` and on contributions.tscircuit.com. Merely opening a PR or adding a name to a sponsorship list does not earn PR points.

Staff and contributors marked ineligible for sponsorship are omitted from sponsorship payouts. A missing Open Collective profile does not erase contribution points, but a valid payout profile is needed for the Open Collective payment workflow.

## Scoring & Sponsorship System

### Overview

PRs are analyzed by AI and assigned a **star rating (0-3 stars)**. 4 and 5 star ratings can only be manually assigned by staff. Weekly scores use `2^(starRating - 1)` per PR, with 1-star PRs capped at 12 per week, plus review points.

Dependency/version adoption, payment bookkeeping, demonstrated no-ops and trivial maintenance receive zero points. A useful zero-star contribution receives 0.5 points. Genuine documentation/test/CI-only repairs receive at most one star; standalone reproductions receive at most two. Missing applicable regression or visual snapshot evidence reduces the rating by one level. Nonvisual changes do not require screenshots. Neither core-repository membership nor adding regression coverage multiplies impact.

Diff filtering only organizes and shortens model input. Filenames, extensions and matching snapshot names do not establish implementation changes or test quality. The evaluation assesses changed behavior and specific assertions.

### Weekly Score → Star String

| Score Range | Star String | Count Value |
|------------|-------------|-------------|
| 0-3 | (empty) | 0 stars |
| 4-10 | ⭐ | 1 star |
| 11-49 | ⭐⭐ | 2 stars |
| 50-81 | ⭐⭐⭐ | 3 stars |
| 82-121 | 👑 | 1 crown |
| 122-161 | 👑👑 | 2 crowns |
| 162+ | 👑👑👑 | 3 crowns |

> Crowns count as 3 stars for sponsorship.

### Monthly Sponsorship Calculation

The sponsorship system calculates monthly payments based on your **weekly star counts** over the complete weeks in that month (typically 4-5 reporting weeks). `getFullWeeksForMonth` selects complete weeks whose recorded end date falls in the month; this is not a strict calendar-month grouping of individual PR merge dates.

**Step 1: Collect Weekly Stars**
- All complete weeks in the month are analyzed
- For sponsorship only, each week's raw score is converted to a numeric star count (⭐ = 1 star, ⭐⭐⭐ = 3 stars) using maintainer-level adjusted score thresholds; when score is unavailable, the saved star string is used
- Example: `[2, 2, 2, 1, 0]` means 2 stars in week 1, 2 stars in week 2, etc.

**Sponsorship-only score threshold multipliers**
(These do not change weekly score displays or contribution overview tables.)
See the latest multiplier mapping in code: [`MAINTAINER_SPONSORSHIP_SCORE_MULTIPLIER`](https://github.com/tscircuit/contribution-tracker/blob/main/lib/scoring/getSponsorshipAmount.ts).

**Step 2: Calculate Metrics**
- **Median stars**: The median value of all weekly star counts
- **Min stars**: The minimum weekly star count
- **Max stars**: The maximum weekly star count
- **High score**: The maximum raw weekly score (0-162+ range from the scoring table) from any week in the month

**Step 3: Determine Base Amount**
The intermediate base amount is calculated based on these metrics (checked in order). The final monthly cap still applies, even where an intermediate tier or maintainer bonus exceeds it:

| Condition | Base Amount |
|-----------|-------------|
| `minStarCount >= 3` | **$700** |
| `medianStars >= 3` | **$550** |
| `medianStars >= 2.5` | **$400** |
| `medianStars >= 2` | **$250** |
| `medianStars >= 1.5` | **$120** |
| `medianStars >= 1` | **$75** |
| `maxStarCount >= 2` | **$45** |
| `maxStarCount >= 1` | **$30** |
| `highScore >= 3` (and all stars = 0) | **$10** |

| Maintainer Level | Monthly Bonus |
|------------------|---------------|
| Level 1 | **$200** |
| Level 2 | **$350** |
| Level 3 | **$500** |
| Level 4 | **$850** |
| Level 5 | **$1300** |
| Level 6 | **$2000** |

**Final Amount** = min(Base Amount + Maintainer Bonus, monthly cap). The default monthly cap is **$200**.

- `mohan-bee`: **$300** monthly cap.

## Historical reproducibility

Reviewed assessments are stored in the existing `pr-analysis` weekly JSON files, with their evidence, source commit SHA and model where available. Weekly scores and Markdown in `contribution-overviews` are rebuilt from those assessments with the normal scoring and rendering functions. Monthly amounts use `getFullWeeksForMonth` and `calculateSponsorship`; no proportional formula or separate exporter is used. The reviewed CSV scope includes contributors with registered Open Collective profiles. The standard exporter can also list contributors without profiles.

The September and October 2026 assessments were freshly evaluated with the current rules after removing filename-based scoring overrides, using gpt-4o-mini without image payloads or cached model responses. Regression tests recompute their ratings, weekly scores and monthly amounts from committed records and compare them with the CSVs. Gross sponsorship amounts must still be reconciled against previous payments before sending expenses.
