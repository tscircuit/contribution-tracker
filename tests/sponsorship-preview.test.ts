import { expect, test } from "bun:test"
import fs from "node:fs"
import {
  buildSponsorshipPreview,
  renderSponsorshipPreview,
} from "../lib/sponsorship-preview"
import { parseSponsorshipCsv } from "../lib/sponsorship-profile-matching"
import type { SendExpense } from "../lib/sponsorship-expense-send"

function previewInput() {
  const sponsorships = parseSponsorshipCsv(
    fs.readFileSync("sponsorships/2026-09.csv", "utf8"),
  )
  return {
    sponsorships,
    sourceSha256: "csv-sha",
    profilesSha256: "profiles-sha",
    matching: {
      month: "2026-09",
      sourceSha256: "csv-sha",
      profilesSha256: "profiles-sha",
      rows: sponsorships.map((row, index) => ({
        ...row,
        githubId: index + 1,
        openCollectiveId: `account-${row.username}`,
        profileUrl: `https://opencollective.com/${row.username.toLowerCase()}`,
        status: "matched-needs-owner-review",
      })),
    },
  }
}

function previewContext(
  expenses: SendExpense[] = [],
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
      const input = previewInput()
      const matched = input.matching.rows.find((row) =>
        row.profileUrl.endsWith(`/${slug}`),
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
    reference: "tscircuit-2026-09-Devesh36",
    payeeId: "account-Devesh36",
    amountCents: 3000,
    currency: "USD",
    ...overrides,
  }
}

test("preview uses all current CSV amounts, including the $300 exception", async () => {
  const input = previewInput()
  const report = await buildSponsorshipPreview(input, previewContext())
  expect(report.rows).toHaveLength(input.sponsorships.length)
  expect(report.readyCents).toBe(68500)
  expect(report.reviewCents).toBe(0)
  expect(
    report.rows.find((row) => row.username === "mohan-bee")?.amountCents,
  ).toBe(30000)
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
  expect(report.readyCents).toBe(65500)
  const summary = renderSponsorshipPreview(report)
  expect(summary).toContain("[Devesh36]")
  expect(summary).toContain("paid |")
  expect(summary).toContain("PAID USD 30.00")
  expect(summary).toContain(
    "No expenses, invoices, emails or payments are sent",
  )
})

test("pending and partial September payments require review instead of appearing ready", async () => {
  for (const expense of [
    existingExpense({ status: "PENDING" }),
    existingExpense({ amountCents: 1000 }),
  ]) {
    const report = await buildSponsorshipPreview(
      previewInput(),
      previewContext([expense]),
    )
    expect(report.readyCents).toBe(65500)
    expect(report.reviewCents).toBe(expense.status === "PENDING" ? 3000 : 2000)
    expect(report.rows.find((row) => row.username === "Devesh36")?.status).toBe(
      expense.status === "PENDING"
        ? "existing-expense-do-not-resend"
        : "partial-payment-review",
    )
  }
})

test("an unassigned test payment never marks September settled", async () => {
  const report = await buildSponsorshipPreview(
    previewInput(),
    previewContext([existingExpense({ reference: null, amountCents: 1000 })]),
  )
  expect(report.readyCents).toBe(65500)
  expect(report.reviewCents).toBe(3000)
  expect(report.rows.find((row) => row.username === "Devesh36")?.status).toBe(
    "unverified-period-review",
  )
})

test("another contribution month does not block this September preview", async () => {
  const report = await buildSponsorshipPreview(
    previewInput(),
    previewContext([
      existingExpense({ reference: "tscircuit-2026-10-Devesh36" }),
    ]),
  )
  expect(report.readyCents).toBe(68500)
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
  const input = previewInput()
  input.matching.rows[0].profileUrl = ""
  input.matching.rows[0].status = "missing-profile"
  const report = await buildSponsorshipPreview(input, previewContext())
  expect(report.missingProfiles).toEqual([input.sponsorships[0].username])
  expect(report.readyCents).toBe(68500 - input.sponsorships[0].amountCents)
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
  expect(report.readyCents).toBe(65500)
  expect(report.reviewCents).toBe(3000)
})
