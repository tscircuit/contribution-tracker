import { expect, test } from "bun:test"
import {
  sponsorshipMonthOptions,
  updateSponsorshipMonthOptions,
} from "../lib/sponsorship-month-options"

test("dropdown starts in December 2026, excludes incomplete/unpublished months and nonmonthly files", () => {
  expect(
    sponsorshipMonthOptions({
      filenames: [
        "2026-09.csv",
        "2026-10.csv",
        "2026-11.csv",
        "2026-12.csv",
        "2027-01.csv",
        "2027-02.csv",
        "2026-12-audited.csv",
        "2026-13.csv",
      ],
      now: new Date("2027-02-01T00:00:00Z"),
    }),
  ).toEqual(["latest", "2027-01", "2026-12"])
  expect(
    sponsorshipMonthOptions({
      filenames: ["2026-12.csv"],
      now: new Date("2026-12-31T23:59:59Z"),
    }),
  ).toEqual(["latest"])
})

test("the six latest available months are sorted, unique and roll over years", () => {
  const filenames = [
    "2026-12.csv",
    ...Array.from({ length: 8 }, (_, i) => `2027-0${i + 1}.csv`),
    "2027-08.csv",
  ]
  expect(
    sponsorshipMonthOptions({
      filenames,
      now: new Date("2027-09-01T00:00:00Z"),
    }),
  ).toEqual([
    "latest",
    "2027-08",
    "2027-07",
    "2027-06",
    "2027-05",
    "2027-04",
    "2027-03",
  ])
})

test("refresh only edits its marked block and is idempotent", () => {
  const workflow =
    "authorization stays\n        # BEGIN GENERATED PAYOUT MONTHS\n        options:\n          - latest\n        # END GENERATED PAYOUT MONTHS\nsend protection stays\n"
  const options = ["latest", "2026-12"]
  const updated = updateSponsorshipMonthOptions({ workflow, options })
  expect(updated).toBe(
    workflow.replace(
      "          - latest\n",
      "          - latest\n          - 2026-12\n",
    ),
  )
  expect(updateSponsorshipMonthOptions({ workflow: updated, options })).toBe(
    updated,
  )
  expect(() =>
    updateSponsorshipMonthOptions({ workflow: "unmarked", options }),
  ).toThrow("exactly one")
  expect(() =>
    updateSponsorshipMonthOptions({ workflow: workflow + workflow, options }),
  ).toThrow("exactly one")
})
