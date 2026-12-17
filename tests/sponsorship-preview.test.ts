import { expect, test } from "bun:test"
import fs from "node:fs"
import {
  buildSponsorshipPreview,
  renderSponsorshipPreview,
} from "../lib/sponsorship-preview"
import { parseSponsorshipCsv } from "../lib/sponsorship-profile-matching"
import {
  summarizeMatchedSponsorships,
  contributorExpenseStatus,
} from "../lib/sponsorship-expense-report"
import type { SendExpense } from "../lib/sponsorship-expense-send"

function previewInput(missingUsernames: string[] = []) {
  const sponsorships = parseSponsorshipCsv(
    fs.readFileSync("sponsorships/2026-10.csv", "utf8"),
  )
  return {
    sponsorships,
    sourceSha256: "csv-sha",
    profilesSha256: "profiles-sha",
    matching: {
      month: "2026-10",
      sourceSha256: "csv-sha",
      profilesSha256: "profiles-sha",
      ...summarizeMatchedSponsorships(
        sponsorships.map((row, index) => {
          const missing = missingUsernames.includes(row.username)
          const contributor = {
            ...row,
            githubId: index + 1,
            openCollectiveId: missing ? undefined : `account-${row.username}`,
            profileUrl: missing
              ? null
              : `https://opencollective.com/${row.username.toLowerCase()}`,
            status: missing ? "missing-profile" : "matched-needs-owner-review",
          }
          return {
            ...contributor,
            ...contributorExpenseStatus({
              contributor,
              expenses: [],
              month: "2026-10",
              lookupAvailable: true,
            }),
          }
        }),
      ),
    },
  }
}

function previewContext(
  expenses: SendExpense[] = [],
  input = previewInput(),
): Parameters<typeof buildSponsorshipPreview>[1] {
  return {
    query: async (query, variables) => {
      expect(query.startsWith("query ")).toBe(true)
      if (query.includes("PreviewAccess"))
        return {
          me: { id: "admin" },
          account: { slug: "tscircuit-contributors", isAdmin: true },
        }
      const slug = String(variables.slug)
      const matched = input.matching.rows.find((row) =>
        row.profileUrl?.endsWith(`/${slug}`),
      )!
      return { account: { id: matched.openCollectiveId, slug, legacyId: 1 } }
    },
    listExpenses: async () => expenses,
  }
}

function existingExpense(overrides: Partial<SendExpense> = {}): SendExpense {
  return {
    id: "expense",
    legacyId: 1,
    status: "PAID",
    reference: "tscircuit-2026-10-Devesh36",
    payeeId: "account-Devesh36",
    amountCents: 7000,
    currency: "USD",
    ...overrides,
  }
}

test("preview uses all current CSV amounts, including an individual amount", async () => {
  const input = previewInput()
  const report = await buildSponsorshipPreview(input, previewContext())
  expect(report.rows).toHaveLength(input.sponsorships.length)
  expect(report.readyCents).toBe(58000)
  expect(report.reviewCents).toBe(0)
  expect(
    report.rows.find((row) => row.username === "mohan-bee")?.amountCents,
  ).toBe(20000)
  expect(report.rows.every((row) => row.status === "unpaid")).toBe(true)
})

test("paid contributors remain visible and are not counted as ready to invoice", async () => {
  const report = await buildSponsorshipPreview(
    previewInput(),
    previewContext([existingExpense()]),
  )
  const row = report.rows.find((row) => row.username === "Devesh36")!
  expect(row.status).toBe("paid")
  expect(row.remainingCents).toBe(0)
  expect(report.readyCents).toBe(51000)
  const summary = renderSponsorshipPreview(report)
  expect(summary).toContain("[Devesh36]")
  expect(summary).toContain("paid |")
  expect(summary).toContain("PAID USD 70.00")
  expect(summary).toContain(
    "No expenses, invoices, emails or payments are sent",
  )
})

test("pending and partial October payments require review instead of appearing ready", async () => {
  for (const expense of [
    existingExpense({ status: "PENDING" }),
    existingExpense({ amountCents: 1000 }),
  ]) {
    const report = await buildSponsorshipPreview(
      previewInput(),
      previewContext([expense]),
    )
    expect(report.readyCents).toBe(51000)
    expect(report.reviewCents).toBe(expense.status === "PENDING" ? 7000 : 6000)
    expect(report.rows.find((row) => row.username === "Devesh36")?.status).toBe(
      expense.status === "PENDING"
        ? "existing-expense-do-not-resend"
        : "partial-payment-review",
    )
  }
})

test("an unassigned test payment never marks October settled", async () => {
  const report = await buildSponsorshipPreview(
    previewInput(),
    previewContext([existingExpense({ reference: null, amountCents: 1000 })]),
  )
  expect(report.readyCents).toBe(51000)
  expect(report.reviewCents).toBe(7000)
  expect(report.rows.find((row) => row.username === "Devesh36")?.status).toBe(
    "unverified-period-review",
  )
})

test("another contribution month does not block this October preview", async () => {
  const report = await buildSponsorshipPreview(
    previewInput(),
    previewContext([
      existingExpense({ reference: "tscircuit-2026-09-Devesh36" }),
    ]),
  )
  expect(report.readyCents).toBe(58000)
})

test("stale CSV/profile matching and altered amounts cannot produce a preview", async () => {
  for (const change of ["sourceSha256", "profilesSha256"] as const) {
    const input = previewInput()
    input.matching[change] = "stale"
    await expect(
      buildSponsorshipPreview(input, previewContext()),
    ).rejects.toThrow("sources changed")
  }
  const input = previewInput()
  input.matching.rows[0].amountCents++
  await expect(
    buildSponsorshipPreview(input, previewContext()),
  ).rejects.toThrow("differs from the current CSV")
})

test("missing profiles are listed but omitted from payout totals", async () => {
  const missingUsername = previewInput().sponsorships[0].username
  const input = previewInput([missingUsername])
  expect(input.matching.missingCount).toBe(1)
  expect(
    input.matching.rows.some((row) => row.username === missingUsername),
  ).toBe(false)
  const report = await buildSponsorshipPreview(input, previewContext())
  expect(report.missingProfiles).toEqual([input.sponsorships[0].username])
  expect(report.readyCents).toBe(58000 - input.sponsorships[0].amountCents)
})

test("incomplete permissions or changed recipient identity stop the preview", async () => {
  const denied = {
    ...previewContext(),
    query: async () => ({
      me: { id: "member" },
      account: { slug: "tscircuit-contributors", isAdmin: false },
    }),
  }
  await expect(buildSponsorshipPreview(previewInput(), denied)).rejects.toThrow(
    "admin visibility",
  )
  const input = previewInput()
  input.matching.rows[0].openCollectiveId = "changed"
  await expect(
    buildSponsorshipPreview(input, previewContext()),
  ).rejects.toThrow("identity changed")
})

test("a paid zero-dollar expense still blocks another invoice", async () => {
  const report = await buildSponsorshipPreview(
    previewInput(),
    previewContext([existingExpense({ amountCents: 0 })]),
  )
  expect(report.rows.find((row) => row.username === "Devesh36")?.status).toBe(
    "existing-expense-do-not-resend",
  )
  expect(report.readyCents).toBe(51000)
  expect(report.reviewCents).toBe(7000)
})

test("the producer's all-missing report yields an empty preview with zero totals", async () => {
  const names = previewInput().sponsorships.map((row) => row.username)
  const input = previewInput(names)
  expect(input.matching.rows).toEqual([])
  expect(input.matching.missingProfiles).toEqual(names)
  const report = await buildSponsorshipPreview(input, previewContext())
  expect(report.rows).toEqual([])
  expect(report.missingProfiles).toEqual(names)
  expect(report.sponsorshipCents).toBe(0)
  expect(report.readyCents).toBe(0)
  expect(report.reviewCents).toBe(0)
})

test("an absent matched row is not silently treated as a missing profile", async () => {
  const input = previewInput()
  input.matching.rows.shift()
  await expect(
    buildSponsorshipPreview(input, previewContext()),
  ).rejects.toThrow("differs from the current CSV")
})

test("conflicting and duplicate missing-profile declarations stop the preview", async () => {
  const input = previewInput()
  input.matching.missingProfiles.push(input.matching.rows[0].username)
  await expect(
    buildSponsorshipPreview(input, previewContext()),
  ).rejects.toThrow("both matched and missing")
  const missing = previewInput([input.sponsorships[0].username])
  missing.matching.missingProfiles.push(missing.matching.missingProfiles[0])
  await expect(
    buildSponsorshipPreview(missing, previewContext()),
  ).rejects.toThrow("Invalid missing-profile list")
})

test("the six reviewed historical payments do not block October or count as October paid", async () => {
  const { excludedPriorExpenses } = JSON.parse(
    fs.readFileSync("sponsorship-expense-exclusions.json", "utf8"),
  )
  expect(excludedPriorExpenses).toHaveLength(6)
  const input = previewInput()
  const payees: Record<string, string> = {
    "mohan-bee": "acc_9pYkhsxI17jMzmSlmeYTz",
    Devesh36: "acc_h96SxJP8YI2G2cC07XQxe",
    trixie010: "acc_g9f1dM0dHTQ20oKBxrOld",
  }
  for (const row of input.matching.rows) {
    if (payees[row.username]) row.openCollectiveId = payees[row.username]
  }
  const expenses: SendExpense[] = excludedPriorExpenses.map(
    (
      entry: {
        id: string
        payeeId: string
        amountCents: number
        currency: string
      },
      index: number,
    ) =>
      existingExpense({
        id: entry.id,
        legacyId: index + 1,
        payeeId: entry.payeeId,
        amountCents: entry.amountCents,
        currency: entry.currency,
        reference: null,
      }),
  )
  const report = await buildSponsorshipPreview(
    { ...input, reviewedExclusions: excludedPriorExpenses },
    previewContext(expenses, input),
  )
  expect(report.readyCents).toBe(58000)
  expect(report.reviewCents).toBe(0)
  expect(
    report.rows.every((row) => row.status === "unpaid" && row.paidCents === 0),
  ).toBe(true)
  expect(
    report.rows.reduce((sum, row) => sum + row.reviewedExpenses.length, 0),
  ).toBe(6)
  const summary = renderSponsorshipPreview(report)
  expect(summary).toContain("Reviewed prior expenses")
  expect(summary).toContain("PAID USD 900.00")
})

test("reviewing one old expense does not bypass a new unknown or October invoice", async () => {
  const prior = existingExpense({ reference: null })
  const exclusions = [
    {
      id: prior.id,
      payeeId: prior.payeeId,
      amountCents: prior.amountCents,
      currency: prior.currency,
      month: "2026-10",
      reason: "Confirmed prior payment",
    },
  ]
  for (const [reference, expectedStatus] of [
    [null, "unverified-period-review"],
    ["tscircuit-2026-10-Devesh36", "existing-expense-do-not-resend"],
  ] as const) {
    const blocking = existingExpense({
      id: "not-reviewed",
      reference,
      status: reference ? "DRAFT" : "PAID",
      amountCents: 500,
    })
    const report = await buildSponsorshipPreview(
      { ...previewInput(), reviewedExclusions: exclusions },
      previewContext([prior, blocking]),
    )
    expect(report.rows.find((row) => row.username === "Devesh36")?.status).toBe(
      expectedStatus,
    )
    expect(report.readyCents).toBe(51000)
    expect(report.reviewCents).toBe(7000)
  }
})
