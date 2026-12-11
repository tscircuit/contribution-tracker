import type { PullRequestWithReviews } from "../types"

/**
 * A PR counts as reviewed when someone other than its author submitted a review
 */
export const isPrReviewed = (pr: PullRequestWithReviews) =>
  Object.values(pr.allReviewsByUser ?? {}).some(
    (reviewer) => reviewer.githubLogin !== pr.user.login,
  )
