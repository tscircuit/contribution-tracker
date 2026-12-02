import { expect, test } from "bun:test"
import { getSponsorshipAmount } from "../lib/scoring/getSponsorshipAmount"
import { calculateSponsorship } from "../scripts/generate-sponsorship-csv"

for (const [weeklyStars, expected] of [
  [[1, 1, 1, 1], 70],
  [[1, 2, 2, 3], 135],
  [[2, 3, 3, 3, 3], 200],
  [[1, 1, 2, 2], 102.5],
  [[2, 2, 3, 3], 167.5],
] as const) {
  test(`December median pricing for ${weeklyStars.join(",")}`, () => {
    expect(
      getSponsorshipAmount({
        weeklyStars: [...weeklyStars],
        highScore: 80,
        contributionMonth: "2026-12",
      }),
    ).toBe(expected)
  })
}

test("earlier contribution months retain previous rates regardless of payment date", () => {
  expect(
    getSponsorshipAmount({
      weeklyStars: [1, 1, 1, 1],
      highScore: 10,
      contributionMonth: "2026-11",
    }),
  ).toBe(75)
  expect(
    getSponsorshipAmount({
      weeklyStars: [1, 1, 2, 2],
      highScore: 30,
      contributionMonth: "2026-10",
    }),
  ).toBe(120)
  expect(
    getSponsorshipAmount({ weeklyStars: [1, 1, 1, 1], highScore: 10 }),
  ).toBe(70)
})

test("existing maximum-star and high-score fallback rules remain unchanged", () => {
  for (const [weeklyStars, highScore, expected] of [
    [[0, 0, 0, 2], 20, 45],
    [[0, 0, 0, 1], 5, 30],
    [[0, 0, 0, 0], 3, 10],
    [[0, 0, 0, 0], 0, 0],
  ] as const)
    expect(
      getSponsorshipAmount({
        weeklyStars: [...weeklyStars],
        highScore,
        contributionMonth: "2026-12",
      }),
    ).toBe(expected)
})

test("the normal monthly calculator selects rates by contribution week end, not run date", () => {
  for (const [month, expected] of [
    [11, 75],
    [12, 70],
  ] as const) {
    const weeks = [1, 8, 15, 22].map((day) => ({
      contributorStatsByLogin: { example: { score: 5 } },
      weekStartDate: new Date(Date.UTC(2026, month - 1, day)),
      weekEndDate: new Date(Date.UTC(2026, month - 1, day + 6)),
    }))
    expect(
      calculateSponsorship(weeks).find((row) => row.username === "example")
        ?.amount,
    ).toBe(expected)
  }
})

test("invalid contribution month cannot select a rate schedule", () => {
  expect(() =>
    getSponsorshipAmount({
      weeklyStars: [1, 1, 1, 1],
      highScore: 10,
      contributionMonth: "2026-13",
    }),
  ).toThrow("Invalid sponsorship contribution month")
})

test("an individual maximum scales with the median instead of guaranteeing a fixed payout", () => {
  for (const [weeklyStars, expected] of [
    [[0, 0, 0, 0], 0],
    [[1, 1, 1, 1], 100],
    [[1, 1, 2, 2], 150],
    [[2, 2, 2, 2], 200],
    [[2, 2, 3, 3], 250],
    [[3, 3, 3, 3], 300],
  ] as const) {
    expect(
      getSponsorshipAmount({
        weeklyStars: [...weeklyStars],
        highScore: 0,
        username: "mohan-bee",
        contributionMonth: "2026-12",
      }),
    ).toBe(expected)
  }
  expect(
    getSponsorshipAmount({
      weeklyStars: [2, 2, 2, 2],
      highScore: 40,
      username: "mohan-bee",
      contributionMonth: "2026-10",
    }),
  ).toBe(300)
})
