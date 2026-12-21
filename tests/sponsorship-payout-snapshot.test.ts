import { expect, test } from "bun:test"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import {
  readPayoutSnapshot,
  assertLivePayoutSnapshotCurrent,
  assertPayoutSnapshotCurrent,
} from "../lib/sponsorship-payout-runtime"

const now = new Date("2027-01-10T00:00:00Z")
function fixture() {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "payout-source-"))
  fs.mkdirSync(path.join(directory, "sponsorships"))
  fs.mkdirSync(path.join(directory, "contribution-overviews"))
  fs.mkdirSync(path.join(directory, "pr-analysis"))
  fs.writeFileSync(
    path.join(directory, "sponsorships/2026-12.csv"),
    "Maintainer username,Sponsorship amount in USD,REMARKS\nalice,70.00,Staff-reviewed amount\n",
  )
  fs.writeFileSync(
    path.join(directory, "sponsorship-profiles.json"),
    JSON.stringify({
      alice: { openCollectiveProfileUrl: "https://opencollective.com/alice" },
    }),
  )
  fs.writeFileSync(
    path.join(directory, "sponsorship-expense-exclusions.json"),
    JSON.stringify({ excludedTestExpenses: [] }),
  )
  for (const week of ["2026-12-01", "2026-12-08", "2026-12-15", "2026-12-22"]) {
    fs.writeFileSync(
      path.join(directory, `contribution-overviews/${week}.json`),
      JSON.stringify({ alice: { githubId: 1, score: 50 } }),
    )
    fs.writeFileSync(path.join(directory, `pr-analysis/${week}.json`), "[]")
  }
  return directory
}

test("each new run reads staff-edited CSV amounts without deriving them from weekly scores", () => {
  const directory = fixture(),
    previous = process.cwd()
  try {
    process.chdir(directory)
    const first = readPayoutSnapshot({ month: "2026-12", now })
    expect(first.sponsorships[0].amountCents).toBe(7000)
    fs.writeFileSync(
      "sponsorships/2026-12.csv",
      "Maintainer username,Sponsorship amount in USD,REMARKS\nalice,123.45,Staff adjustment\n",
    )
    expect(() => assertPayoutSnapshotCurrent(first)).toThrow("sources changed")
    const second = readPayoutSnapshot({ month: "latest", now })
    expect(second.sponsorships[0].amountCents).toBe(12345)
    expect(second.csvSha256).not.toBe(first.csvSha256)
    expect(second.weekStarts).toEqual([
      "2026-12-01",
      "2026-12-08",
      "2026-12-15",
      "2026-12-22",
    ])
  } finally {
    process.chdir(previous)
    fs.rmSync(directory, { recursive: true, force: true })
  }
})

test("missing CSVs and incomplete weekly inputs fail instead of using another month's data", () => {
  const directory = fixture(),
    previous = process.cwd()
  try {
    process.chdir(directory)
    expect(() =>
      readPayoutSnapshot({
        month: "2027-01",
        now: new Date("2027-02-10T00:00:00Z"),
      }),
    ).toThrow("Publish sponsorships/2027-01.csv")
    fs.rmSync("contribution-overviews/2026-12-08.json")
    expect(() => readPayoutSnapshot({ month: "2026-12", now })).toThrow(
      "all completed weekly overviews",
    )
  } finally {
    process.chdir(previous)
    fs.rmSync(directory, { recursive: true, force: true })
  }
})

test("profile edits invalidate a previously loaded payout snapshot", () => {
  const directory = fixture(),
    previous = process.cwd()
  try {
    process.chdir(directory)
    const snapshot = readPayoutSnapshot({ month: "2026-12", now })
    fs.writeFileSync(
      "sponsorship-profiles.json",
      JSON.stringify({
        alice: {
          openCollectiveProfileUrl: "https://opencollective.com/different",
        },
      }),
    )
    expect(() => assertPayoutSnapshotCurrent(snapshot)).toThrow(
      "sources changed",
    )
  } finally {
    process.chdir(previous)
    fs.rmSync(directory, { recursive: true, force: true })
  }
})

test("a remote main change blocks later invitations with unchanged local sources", async () => {
  const directory = fixture(),
    previous = process.cwd()
  try {
    process.chdir(directory)
    const snapshot = readPayoutSnapshot({ month: "2026-12", now })
    let mainSha = "approved-commit"
    let created = 0
    const create = async () => {
      await assertLivePayoutSnapshotCurrent({
        snapshot,
        expectedSha: "approved-commit",
        readMainSha: async () => mainSha,
      })
      created++
    }
    await create()
    mainSha = "staff-correction-merged"
    await expect(create()).rejects.toThrow("Live main changed")
    expect(created).toBe(1)
    expect(() => assertPayoutSnapshotCurrent(snapshot)).not.toThrow()
    await expect(
      assertLivePayoutSnapshotCurrent({
        snapshot,
        expectedSha: "approved-commit",
        readMainSha: async () => undefined,
      }),
    ).rejects.toThrow("could not be verified")
  } finally {
    process.chdir(previous)
    fs.rmSync(directory, { recursive: true, force: true })
  }
})
