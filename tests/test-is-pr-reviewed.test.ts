import { expect, it } from "bun:test"
import type { PullRequestWithReviews, ReviewerStats } from "lib/types"
import { isPrReviewed } from "lib/utils/is-pr-reviewed"

const createPr = (reviewerLogins: string[]) =>
  ({
    user: { login: "author" },
    allReviewsByUser: Object.fromEntries(
      reviewerLogins.map((githubLogin) => [
        githubLogin,
        { githubLogin, approvalsGiven: 0, rejectionsGiven: 0 } as ReviewerStats,
      ]),
    ),
  }) as PullRequestWithReviews

it("only treats PRs reviewed by someone other than the author as reviewed", () => {
  expect(isPrReviewed(createPr([]))).toBe(false)
  expect(isPrReviewed(createPr(["author"]))).toBe(false)
  expect(isPrReviewed(createPr(["reviewer"]))).toBe(true)
})
