import fs from "node:fs"
import path from "node:path"
import { createHash } from "node:crypto"
import { requestJson } from "../scripts/match-sponsorship-profiles"
import { getFullWeeksForMonth } from "../scripts/generate-sponsorship-csv"
import {
  parseProfiles,
  parseSponsorshipCsv,
} from "./sponsorship-profile-matching"
import type { ReviewedExpenseExclusion } from "./sponsorship-expense-exclusions"
import type { AnalyzedPR, ContributorStats } from "./types"
import {
  assertPayoutAuthorization,
  assertProtectedPayoutEnvironment,
  PAYOUT_ENVIRONMENT,
  PAYOUT_REPOSITORY,
  resolvePayoutMonth,
} from "./sponsorship-payout-policy"

export function sponsorshipSourceHash(source: string) {
  return createHash("sha256").update(source).digest("hex")
}

export async function assertProductionPayoutAccess() {
  if (
    process.env.GITHUB_ACTIONS !== "true" ||
    process.env.GITHUB_WORKFLOW_REF !==
      `${PAYOUT_REPOSITORY}/.github/workflows/sponsorship-payouts.yml@refs/heads/main`
  )
    throw new Error("Use the production Sponsorship Payouts workflow on main")
  const headers = {
    Accept: "application/vnd.github+json",
    Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
  }
  const trigger = process.env.GITHUB_TRIGGERING_ACTOR
  if (!trigger || !/^[a-z\d-]+$/i.test(trigger))
    throw new Error("Missing triggering GitHub actor")
  const actor = await requestJson(
    `https://api.github.com/users/${encodeURIComponent(trigger)}`,
    { headers },
  )
  const main = await requestJson(
    `https://api.github.com/repos/${PAYOUT_REPOSITORY}/git/ref/heads/main`,
    { headers },
  )
  assertPayoutAuthorization({
    repository: process.env.GITHUB_REPOSITORY,
    ref: process.env.GITHUB_REF,
    event: process.env.GITHUB_EVENT_NAME,
    actorId: process.env.GITHUB_ACTOR_ID,
    triggeringActorId: String(actor.id),
    workflowSha: process.env.GITHUB_SHA,
    mainSha: main.object?.sha,
  })
  const environment = await requestJson(
    `https://api.github.com/repos/${PAYOUT_REPOSITORY}/environments/${PAYOUT_ENVIRONMENT}`,
    { headers },
  )
  const branches = await requestJson(
    `https://api.github.com/repos/${PAYOUT_REPOSITORY}/environments/${PAYOUT_ENVIRONMENT}/deployment-branch-policies`,
    { headers },
  )
  assertProtectedPayoutEnvironment({ environment, branches })
}

export function readPayoutSnapshot({
  month,
  now = new Date(),
}: { month?: string; now?: Date } = {}) {
  const selectedMonth = resolvePayoutMonth({ month, now })
  const csvPath = path.join("sponsorships", `${selectedMonth}.csv`)
  if (!fs.existsSync(csvPath))
    throw new Error(
      `Publish ${csvPath} before running payouts. No amounts will be calculated by this workflow`,
    )
  const source = fs.readFileSync(csvPath, "utf8")
  const sponsorships = parseSponsorshipCsv(source)
  if (!sponsorships.length)
    throw new Error("No positive sponsorship rows found")
  if (
    !Number.isSafeInteger(
      sponsorships.reduce((sum, row) => sum + row.amountCents, 0),
    )
  )
    throw new Error("Unsafe CSV sponsorship total")
  const profilesSource = fs.readFileSync("sponsorship-profiles.json", "utf8")
  const exclusionsSource = fs.readFileSync(
    "sponsorship-expense-exclusions.json",
    "utf8",
  )
  const configuration: {
    excludedTestExpenses?: ReviewedExpenseExclusion[]
    excludedPriorExpenses?: ReviewedExpenseExclusion[]
  } = JSON.parse(exclusionsSource)
  const [year, calendarMonth] = selectedMonth.split("-").map(Number)
  const weeks = getFullWeeksForMonth(year, calendarMonth, now)
  let expectedWeeks = 0
  for (
    let day = 1;
    day <= new Date(Date.UTC(year, calendarMonth, 0)).getUTCDate();
    day++
  ) {
    if (new Date(Date.UTC(year, calendarMonth - 1, day)).getUTCDay() === 1)
      expectedWeeks++
  }
  if (weeks.length !== expectedWeeks)
    throw new Error(
      "Publish all completed weekly overviews for the contribution month before paying it",
    )
  const weekStarts = weeks
    .map((week) => week.weekStartDate.toISOString().slice(0, 10))
    .sort()
  const overviews: Record<string, ContributorStats>[] = weekStarts.map((week) =>
    JSON.parse(fs.readFileSync(`contribution-overviews/${week}.json`, "utf8")),
  )
  const prs: AnalyzedPR[] = weekStarts.flatMap((week) =>
    JSON.parse(fs.readFileSync(`pr-analysis/${week}.json`, "utf8")),
  )
  return {
    month: selectedMonth,
    csvPath,
    sponsorships,
    profiles: parseProfiles(profilesSource),
    overviews,
    prs,
    weekStarts,
    exclusions: [
      ...(configuration.excludedTestExpenses ?? []),
      ...(configuration.excludedPriorExpenses ?? []),
    ],
    csvSha256: sponsorshipSourceHash(source),
    profilesSha256: sponsorshipSourceHash(profilesSource),
    exclusionsSha256: sponsorshipSourceHash(exclusionsSource),
  }
}

export function assertPayoutSnapshotCurrent(
  snapshot: ReturnType<typeof readPayoutSnapshot>,
) {
  if (
    sponsorshipSourceHash(fs.readFileSync(snapshot.csvPath, "utf8")) !==
      snapshot.csvSha256 ||
    sponsorshipSourceHash(
      fs.readFileSync("sponsorship-profiles.json", "utf8"),
    ) !== snapshot.profilesSha256 ||
    sponsorshipSourceHash(
      fs.readFileSync("sponsorship-expense-exclusions.json", "utf8"),
    ) !== snapshot.exclusionsSha256
  )
    throw new Error(
      "Payout sources changed during this run; start a fresh run and reconcile any recorded results",
    )
}

async function readLiveMainSha() {
  const main = await requestJson(
    `https://api.github.com/repos/${PAYOUT_REPOSITORY}/git/ref/heads/main`,
    {
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        "Cache-Control": "no-cache",
      },
      cache: "no-store",
    },
  )
  return main.object?.sha
}

export async function assertLivePayoutSnapshotCurrent({
  snapshot,
  expectedSha = process.env.GITHUB_SHA,
  readMainSha = readLiveMainSha,
}: {
  snapshot: ReturnType<typeof readPayoutSnapshot>
  expectedSha?: string
  readMainSha?: () => Promise<string | undefined>
}) {
  assertPayoutSnapshotCurrent(snapshot)
  const mainSha = await readMainSha()
  if (!expectedSha || !mainSha || mainSha !== expectedSha)
    throw new Error(
      "Live main changed or could not be verified; stop invitations and start a fresh run to review current payout sources",
    )
}
