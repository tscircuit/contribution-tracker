import { isNonContribution } from "../ai-stuff/getConstributionStarRatingFromAttributes"
import { MAINTAINERS } from "./maintainers"
import type { AnalyzedPR, ContributorStats } from "../types"

export interface ContributorScore {
  /**
   * @deprecated
   */
  tiny: number
  /**
   * @deprecated
   */
  minor: number
  /**
   * @deprecated
   */
  major: number

  rating0Count: number
  rating1Count: number
  rating2Count: number
  rating3Count: number
  rating4Count: number
  rating5Count: number

  score: number
}

/**
 * Calculate score for a contributor based on PRs and reviews
 */
export function getContributorScore({
  contributorPRs,
  contributorStats,
  contributor,
}: {
  contributorPRs: AnalyzedPR[]
  contributorStats: ContributorStats | undefined
  contributor?: string
}): ContributorScore {
  const result: ContributorScore = {
    major: 0,
    minor: 0,
    tiny: 0,
    score: 0,
    rating0Count: 0,
    rating1Count: 0,
    rating2Count: 0,
    rating3Count: 0,
    rating4Count: 0,
    rating5Count: 0,
  }

  // Impact values for scoring
  const impactWorth = { Major: 4, Minor: 2, Tiny: 1 }

  // Calculate score from PRs
  for (const pr of contributorPRs) {
    if (isNonContribution(pr)) continue
    // Count PRs by impact level
    switch (pr.impact) {
      case "Major":
        result.major++
        break
      case "Minor":
        result.minor++
        break
      case "Tiny":
        result.tiny++
        break
    }

    if (pr.starRating !== undefined) {
      result[`rating${pr.starRating}Count`]++

      const isWithinTinyPrCap = pr.starRating !== 1 || result.rating1Count <= 12

      if (isWithinTinyPrCap) {
        result.score += 2 ** ((pr.starRating ?? 0) - 1)
      }
    }

    // Add score based on impact
    // const impactScore = impactWorth[pr.impact]
    // if (!Number.isNaN(impactScore) && typeof impactScore === "number") {
    //   result.score += impactScore
    // }
  }

  // If no contributor stats, we're done
  if (!contributorStats) {
    return result
  }

  const isMaintainer =
    contributor && (MAINTAINERS as Record<string, string>)[contributor]

  const totalDistinctPrsReviewed = contributorStats.distinctPrsReviewedByWeek
    ? Object.entries(contributorStats.distinctPrsReviewedByWeek).reduce(
        (total, [reviewWeek, reviewedPrs]) => {
          if (
            (contributorStats.downvotedReviewsGivenByWeek?.[reviewWeek] ?? 0) >=
            3
          ) {
            return total
          }
          return total + reviewedPrs.nonCodeOwner + reviewedPrs.asCodeOwner
        },
        0,
      )
    : (contributorStats.distinctPrsReviewedNonCodeOwner || 0) +
      (contributorStats.distinctPrsReviewedAsCodeOwner || 0)
  let reviewPoints = Math.min(totalDistinctPrsReviewed, isMaintainer ? 15 : 5)

  if (!isMaintainer) {
    reviewPoints = Math.min(reviewPoints, impactWorth.Tiny)
  }

  if (
    !contributorStats.distinctPrsReviewedByWeek &&
    (contributorStats.downvotedReviewsGiven ?? 0) >= 3
  ) {
    reviewPoints = 0
  }

  result.score += reviewPoints

  return result
}
