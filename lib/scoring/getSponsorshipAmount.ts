import { MAINTAINERS } from "./maintainers"
import { SPONSORSHIP_STAR_SCORE_THRESHOLDS } from "./scoreToStars"

export const MONTHLY_SPONSORSHIP_CAP = 200
export const MONTHLY_SPONSORSHIP_CAP_EXCEPTIONS: Record<string, number> = {
  "mohan-bee": 300,
}

export const MAINTAINER_BASE = {
  maintainer1: 200,
  maintainer2: 350,
  maintainer3: 500,
  maintainer4: 850,
  maintainer5: 1300,
  maintainer6: 2000,
}

export const MAINTAINER_SPONSORSHIP_SCORE_MULTIPLIER = {
  maintainer1: 1,
  maintainer2: 0.8,
  maintainer3: 0.6,
  maintainer4: 0.4,
  maintainer5: 0.2,
  maintainer6: 0,
}

export const STANDARD_MONTHLY_SPONSORSHIP_AMOUNT = 200
export const SPONSORSHIP_RATES_EFFECTIVE_MONTH = "2026-09"

// Keep earlier reporting periods reproducible when rates change.
const LEGACY_MIN_STAR_TIERS = [{ threshold: 3, amount: 700 }]
const LEGACY_MEDIAN_STAR_TIERS = [
  { threshold: 3, amount: 550 },
  { threshold: 2.5, amount: 400 },
  { threshold: 2, amount: 250 },
  { threshold: 1.5, amount: 120 },
  { threshold: 1, amount: 75 },
]

// Tiers checked in order - first match wins.
export const MIN_STAR_TIERS = [
  { threshold: 3, amount: STANDARD_MONTHLY_SPONSORSHIP_AMOUNT },
]
export const MEDIAN_STAR_TIERS = [
  { threshold: 3, amount: STANDARD_MONTHLY_SPONSORSHIP_AMOUNT },
  { threshold: 2.5, amount: 167.5 },
  { threshold: 2, amount: 135 },
  { threshold: 1.5, amount: 102.5 },
  { threshold: 1, amount: 70 },
]

export const MAX_STAR_TIERS = [
  { threshold: 2, amount: 45 },
  { threshold: 1, amount: 30 },
]

export const HIGH_SCORE_TIERS = [{ threshold: 3, amount: 10 }]

export function scoreToSponsorshipStarCount(
  score: number,
  username?: string,
): number {
  const maintainerLevel =
    username && Object.hasOwn(MAINTAINERS, username)
      ? MAINTAINERS[username as keyof typeof MAINTAINERS]
      : undefined
  const mappedMultiplier =
    maintainerLevel === undefined
      ? undefined
      : MAINTAINER_SPONSORSHIP_SCORE_MULTIPLIER[
          maintainerLevel as keyof typeof MAINTAINER_SPONSORSHIP_SCORE_MULTIPLIER
        ]
  const thresholdMultiplier = mappedMultiplier ?? 1

  if (thresholdMultiplier === 0) return 3

  for (const threshold of SPONSORSHIP_STAR_SCORE_THRESHOLDS) {
    if (score >= threshold.minScore * thresholdMultiplier) {
      return threshold.stars
    }
  }

  return 0
}
/**
 * Calculates sponsorship amount based on weekly stars over the past 4 weeks
 * @param weeklyStars Array of star counts for the past 4 weeks
 * @param highScore Highest recorded score
 * @returns Calculated sponsorship amount in USD
 */
export function getSponsorshipAmount({
  weeklyStars,
  highScore,
  username,
  contributionMonth,
}: {
  weeklyStars: number[]
  highScore: number
  username?: string
  contributionMonth?: string
}): number {
  if (
    contributionMonth !== undefined &&
    !/^\d{4}-(0[1-9]|1[0-2])$/.test(contributionMonth)
  )
    throw new Error("Invalid sponsorship contribution month")
  const normalizedUsername = username?.toLowerCase() ?? ""
  const hasIndividualRatePolicy = Object.hasOwn(
    MONTHLY_SPONSORSHIP_CAP_EXCEPTIONS,
    normalizedUsername,
  )
  const fullSponsorshipAmount = hasIndividualRatePolicy
    ? MONTHLY_SPONSORSHIP_CAP_EXCEPTIONS[normalizedUsername]
    : STANDARD_MONTHLY_SPONSORSHIP_AMOUNT
  const useLegacyRates =
    contributionMonth !== undefined &&
    contributionMonth < SPONSORSHIP_RATES_EFFECTIVE_MONTH
  const minStarTiers = useLegacyRates
    ? LEGACY_MIN_STAR_TIERS
    : [{ threshold: 3, amount: fullSponsorshipAmount }]
  const medianStarTiers = useLegacyRates
    ? LEGACY_MEDIAN_STAR_TIERS
    : hasIndividualRatePolicy
      ? MEDIAN_STAR_TIERS.map(({ threshold }) => ({
          threshold,
          amount:
            Math.round((fullSponsorshipAmount * 100 * threshold) / 3) / 100,
        }))
      : MEDIAN_STAR_TIERS
  // Calculate the median, max, and min of stars
  const sortedStars = [...weeklyStars].sort((a, b) => a - b)
  const medianStars =
    sortedStars.length === 0
      ? 0
      : sortedStars.length % 2 === 0
        ? (sortedStars[sortedStars.length / 2 - 1] +
            sortedStars[sortedStars.length / 2]) /
          2
        : sortedStars[Math.floor(sortedStars.length / 2)]
  const maxStarCount =
    sortedStars.length === 0 ? 0 : sortedStars[sortedStars.length - 1]
  const minStarCount = sortedStars.length === 0 ? 0 : sortedStars[0]

  const maintainerBase =
    (username &&
      Object.hasOwn(MAINTAINERS, username) &&
      MAINTAINER_BASE[
        MAINTAINERS[
          username as keyof typeof MAINTAINERS
        ] as keyof typeof MAINTAINER_BASE
      ]) ||
    0

  // Determine base amount - check tiers in order
  let baseAmount = 0

  // Check min star tiers first
  for (const tier of minStarTiers) {
    if (minStarCount >= tier.threshold) {
      baseAmount = tier.amount
      break
    }
  }

  // Check median star tiers
  if (baseAmount === 0) {
    for (const tier of medianStarTiers) {
      if (medianStars >= tier.threshold) {
        baseAmount = tier.amount
        break
      }
    }
  }

  // Check max star tiers
  if (baseAmount === 0) {
    for (const tier of MAX_STAR_TIERS) {
      if (maxStarCount >= tier.threshold) {
        baseAmount = tier.amount
        break
      }
    }
  }

  // Check high score tiers (only if all stars = 0)
  if (baseAmount === 0) {
    for (const tier of HIGH_SCORE_TIERS) {
      if (highScore >= tier.threshold) {
        baseAmount = tier.amount
        break
      }
    }
  }

  // New rates are earned by median stars, without an automatic role top-up.
  // Preserve the old calculation when replaying an earlier contribution month.
  return Math.min(
    baseAmount + (useLegacyRates ? maintainerBase : 0),
    fullSponsorshipAmount,
  )
}
