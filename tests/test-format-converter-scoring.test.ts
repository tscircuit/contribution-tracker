import { describe, expect, it } from "bun:test"
import { getContributionStarRatingFromAttributes } from "lib/ai-stuff/getConstributionStarRatingFromAttributes"
import {
  PR_ATTRIBUTES,
  type PrAttributeSchema,
} from "lib/ai-stuff/pr-attributes"

const createConverterAttributes = (
  hasMajorImpact: boolean,
): PrAttributeSchema =>
  Object.fromEntries(
    Object.keys(PR_ATTRIBUTES).map((key) => [
      key,
      key === "changes_runtime_implementation"
        ? true
        : [
              "major_library_algorithm_contribution",
              "substantial_impact",
              "has_relevant_regression_test",
            ].includes(key)
          ? hasMajorImpact
          : false,
    ]),
  ) as PrAttributeSchema

describe("format converter PR scoring", () => {
  for (const repo of [
    "tscircuit/circuit-json-to-altium",
    "tscircuit/circuit-json-to-kicad",
  ]) {
    it(`always rates PRs to ${repo} as tiny`, () => {
      expect(
        getContributionStarRatingFromAttributes({
          attributes: createConverterAttributes(false),
          repo,
        }),
      ).toBe(1)
      expect(
        getContributionStarRatingFromAttributes({
          attributes: createConverterAttributes(true),
          repo,
        }),
      ).toBe(1)
    })

    it(`overrides manual ratings for ${repo}`, () => {
      for (const rating of [0, 1, 2, 3, 4, 5] as const) {
        expect(
          getContributionStarRatingFromAttributes({
            attributes: createConverterAttributes(true),
            repo,
            manualStarRating: rating,
          }),
        ).toBe(1)
      }
    })
  }

  it("preserves automatic and manual ratings for other repositories", () => {
    const repo = "tscircuit/core"
    expect(
      getContributionStarRatingFromAttributes({
        attributes: createConverterAttributes(false),
        repo,
      }),
    ).toBe(1)
    expect(
      getContributionStarRatingFromAttributes({
        attributes: createConverterAttributes(true),
        repo,
      }),
    ).toBe(3)
    expect(
      getContributionStarRatingFromAttributes({
        attributes: createConverterAttributes(true),
        repo,
        manualStarRating: 0,
      }),
    ).toBe(0)
    expect(
      getContributionStarRatingFromAttributes({
        attributes: createConverterAttributes(false),
        repo,
        manualStarRating: 5,
      }),
    ).toBe(5)
  })
})
