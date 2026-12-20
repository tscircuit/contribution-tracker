import { describe, expect, test } from "bun:test"
import { filterDiff } from "../lib/data-processing/filter-diff"
import { applyHardwareReimbursements } from "../lib/hardware-reimbursements"
import {
  getSponsorshipAmount,
  scoreToSponsorshipStarCount,
} from "../lib/scoring/getSponsorshipAmount"
import { batchProcess } from "../lib/utils/batch-process"
import { parseCodeownersFile } from "../lib/utils/code-owner-utils"

describe("getSponsorshipAmount & scoreToSponsorshipStarCount", () => {
  test("does not award maximum tier when weeklyStars is empty", () => {
    expect(
      getSponsorshipAmount({
        weeklyStars: [],
        highScore: 0,
      }),
    ).toBe(0)

    expect(
      getSponsorshipAmount({
        weeklyStars: [],
        highScore: 3,
      }),
    ).toBe(10)
  })

  test("ignores Object.prototype keys when checking MAINTAINERS", () => {
    expect(scoreToSponsorshipStarCount(11, "toString")).toBe(2)
    expect(
      getSponsorshipAmount({
        weeklyStars: [1, 1, 1, 1],
        highScore: 4,
        username: "constructor",
        contributionMonth: "2026-08",
      }),
    ).toBe(75)
  })
})

describe("applyHardwareReimbursements", () => {
  test("merges reimbursements case-insensitively with existing sponsorship rows", () => {
    const result = applyHardwareReimbursements(
      [{ username: "Seveibar", amount: 100, remarks: "Monthly sponsorship" }],
      [
        {
          username: "seveibar",
          amount: 25.5,
          description: "USB tester",
          date: new Date("2026-10-10T00:00:00Z"),
        },
      ],
    )

    expect(result).toHaveLength(1)
    expect(result[0].username).toBe("Seveibar")
    expect(result[0].amount).toBe(125.5)
    expect(result[0].remarks).toContain("Hardware reimbursement (USB tester)")
  })
})

describe("filterDiff", () => {
  test("parses paths with spaces, CRLF headers, bun.lockb, and uppercase image extensions", () => {
    const diff = [
      "diff --git a/bun.lockb b/bun.lockb",
      "Binary files a/bun.lockb and b/bun.lockb differ",
      'diff --git "a/assets/my board.PNG" "b/assets/my board.PNG"',
      "Binary files differ",
      "diff --git a/src/my file.ts b/src/my file.ts",
      "+++ b/src/my file.ts",
      "+export const ok = true",
    ].join("\r\n")

    const filtered = filterDiff(diff)
    expect(filtered).not.toContain("bun.lockb")
    expect(filtered).toContain(
      "[Visual artifact changed: assets/my board.PNG; content omitted.",
    )
    expect(filtered).toContain("export const ok = true")
  })
})

describe("batchProcess", () => {
  test("throws RangeError instead of hanging when concurrency is non-positive or non-finite", async () => {
    await expect(batchProcess([1, 2], async (x) => x, 0, 0)).rejects.toThrow(
      RangeError,
    )
    await expect(batchProcess([1, 2], async (x) => x, -2, 0)).rejects.toThrow(
      RangeError,
    )
    await expect(
      batchProcess([1, 2], async (x) => x, Number.NaN, 0),
    ).rejects.toThrow(RangeError)
  })
})

describe("parseCodeownersFile", () => {
  test("ignores inline comments and trims CRLF line endings", () => {
    const parsed = parseCodeownersFile(
      "* @alice @bob # default maintainers\r\n/docs/ @carol # docs owner\r\n",
    )

    expect(parsed).toEqual([
      { paths: ["*"], owners: ["alice", "bob"] },
      { paths: ["/docs/"], owners: ["carol"] },
    ])
  })
})
