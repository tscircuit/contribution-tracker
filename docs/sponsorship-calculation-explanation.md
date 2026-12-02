# Sponsorship Calculation Explanation

This document explains how contribution points, scores, and sponsorship tiers are calculated. It exists outside the weekly overview so the contribution summary stays focused on work completed.

## Weekly stars and sponsorship

Contributions earn a weekly sponsorship rating from one to three stars. The median weekly rating across the month's four to five reporting weeks determines the amount earned toward the **$200 full sponsorship amount**. Weeks below the one-star threshold count as zero when calculating the median.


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

Eligible merged PRs are scored in their reporting week; opening or closing an unmerged PR is not a merged contribution. Weekly scores combine eligible PR points with the existing distinct-PR review credit: up to one review point for standard contributors. Scores are computed by `lib/scoring/getContributorScore.ts`; individual PR ratings and evidence are saved in `pr-analysis`, and weekly scores appear in `contribution-overviews` and on contributions.tscircuit.com. Merely opening a PR or adding a name to a sponsorship list does not earn PR points.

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

Monthly sponsorships use four to five weekly reporting periods, Wednesday through Tuesday. Keep the existing reporting-period selection and weekly scoring; the change is how the median star rating translates into a sponsorship amount.

1. Collect the weekly sponsorship ratings for the month, including zero-star weeks.
2. Sort the ratings and take their median. For four weeks, average the two middle ratings; for five weeks, use the middle rating.
3. Use the median to select the monthly amount: **one star = $70, two stars = $135, three stars = $200**. Half-star medians use the amount halfway between the neighboring rates.

| Median weekly stars | Monthly amount |
|---|---:|
| 1 | **$70.00** |
| 1.5 | **$102.50** |
| 2 | **$135.00** |
| 2.5 | **$167.50** |
| 3 | **$200.00** |

For medians below one star, retain the existing fallback checks in order:

| Condition | Monthly amount |
|---|---:|
| At least one week has 2 or more stars | **$45.00** |
| At least one week has 1 or more stars | **$30.00** |
| No weekly stars, but a weekly score of at least 3 | **$10.00** |

If none of these conditions applies, the sponsorship amount is $0.

These rates apply to contribution months from **2026-12 onward**. Earlier contribution months retain their previous rates, even if exported or paid later.

Examples: `[1, 1, 1, 1]` earns $70; `[1, 2, 2, 3]` earns $135; `[2, 3, 3, 3, 3]` earns $200.


## Historical reproducibility

Reviewed assessments are stored in the existing `pr-analysis` weekly JSON files, with their evidence, source commit SHA and model where available. Weekly scores and Markdown in `contribution-overviews` are rebuilt from those assessments with the normal scoring and rendering functions. Monthly amounts use `getFullWeeksForMonth` and `calculateSponsorship`; no separate exporter is used. The reviewed CSV scope includes contributors with registered Open Collective profiles. The standard exporter can also list contributors without profiles.

The September and October 2026 assessments were freshly evaluated with the current rules after removing filename-based scoring overrides, using gpt-4o-mini without image payloads or cached model responses. Regression tests recompute their ratings, weekly scores and monthly amounts from committed records and compare them with the CSVs. Gross sponsorship amounts must still be reconciled against previous payments before sending expenses.
