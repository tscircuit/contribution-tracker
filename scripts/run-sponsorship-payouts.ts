import { assertInvoiceSendingEnabled } from "../lib/sponsorship-payout-policy"
import fs from "node:fs"
import {
  assertProductionPayoutAccess,
  assertLivePayoutSnapshotCurrent,
  readPayoutSnapshot,
} from "../lib/sponsorship-payout-runtime"
import {
  runSponsorshipBatch,
  renderSponsorshipBatch,
  type SponsorshipBatchCandidate,
  type SponsorshipBatchRow,
} from "../lib/sponsorship-batch"
import {
  historicalGithubId,
  requireGithubIdentity,
} from "../lib/sponsorship-profile-matching"
import { PAYER_SLUG } from "../lib/sponsorship-expense-report"
import {
  reviewedExpenseExclusionsForMonth,
  verifyReviewedExpenseExclusions,
} from "../lib/sponsorship-expense-exclusions"
import {
  allocatePrItems,
  sendExpenseOnce,
} from "../lib/sponsorship-expense-send"
import {
  collectiveQuery,
  listAuthenticatedExpenses,
  readAuthenticatedExpenseHistory,
  normalizeExpense,
  createMonthlySponsorshipInvitation,
  GithubLedgerStore,
} from "./send-selected-sponsorship"
import { requestJson } from "./match-sponsorship-profiles"

async function main() {
  await assertProductionPayoutAccess()
  if (!process.env.OPENCOLLECTIVE_TOKEN)
    throw new Error(
      "Configure the payment token in the protected sponsorship-payouts environment",
    )
  const operation = process.env.SPONSORSHIP_OPERATION
  if (operation !== "preview" && operation !== "send_invoices")
    throw new Error("Choose preview or send_invoices")
  assertInvoiceSendingEnabled({
    operation,
    enabled: process.env.SPONSORSHIP_INVOICE_SENDING_ENABLED,
  })
  const snapshot = readPayoutSnapshot({ month: process.env.SPONSORSHIP_MONTH })
  const directory = `sponsorship-payouts/${snapshot.month}`
  const manifest = JSON.parse(
    fs.readFileSync(`${directory}/manifest.json`, "utf8"),
  )
  if (
    manifest.month !== snapshot.month ||
    manifest.operation !== operation ||
    manifest.commit !== process.env.GITHUB_SHA ||
    manifest.csvSha256 !== snapshot.csvSha256 ||
    manifest.profilesSha256 !== snapshot.profilesSha256 ||
    manifest.exclusionsSha256 !== snapshot.exclusionsSha256
  )
    throw new Error("Payout source differs from the validated run manifest")
  const access = await collectiveQuery(
    "query PayoutAccess($slug:String!){me{id} account(slug:$slug){id slug ... on Collective{isAdmin}}}",
    { slug: PAYER_SLUG },
  )
  if (
    !access.me?.id ||
    access.account?.slug !== PAYER_SLUG ||
    access.account.isAdmin !== true
  )
    throw new Error(
      "The payment token must have collective-admin expense visibility",
    )
  const candidates: SponsorshipBatchCandidate[] = []
  const blocked: SponsorshipBatchRow[] = []
  for (const row of snapshot.sponsorships) {
    try {
      const profile = snapshot.profiles.get(row.username.toLowerCase())
      if (!profile)
        throw new Error("Missing registered Open Collective profile")
      const githubId = historicalGithubId(row.username, snapshot.overviews)
      const github = await requestJson(
        `https://api.github.com/users/${encodeURIComponent(row.username)}`,
        {
          headers: {
            Accept: "application/vnd.github+json",
            Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
          },
        },
      )
      requireGithubIdentity({
        username: row.username,
        expectedId: githubId,
        current: github,
      })
      const slug = profile.split("/").at(-1)!
      const result = await collectiveQuery(
        "query PayoutPayee($slug:String!){account(slug:$slug){id legacyId slug}}",
        { slug },
      )
      const account = result.account
      if (
        !account ||
        typeof account.id !== "string" ||
        !account.id ||
        account.slug !== slug ||
        !Number.isSafeInteger(account.legacyId) ||
        account.legacyId <= 0
      )
        throw new Error(
          "Open Collective recipient identity could not be verified",
        )
      const prs = snapshot.prs.filter(
        (pr) =>
          (pr.contributorId ?? pr.user?.id) === githubId &&
          pr.state === "merged" &&
          pr.merged_at,
      )
      candidates.push({
        plan: {
          month: snapshot.month,
          githubId,
          username: row.username,
          payerSlug: PAYER_SLUG,
          payeeId: account.id,
          payeeLegacyId: account.legacyId,
          payeeSlug: slug,
          amountCents: row.amountCents,
          reference: `${PAYER_SLUG}:github:${githubId}:sponsorship:${snapshot.month}`,
          items: allocatePrItems({ prs, amountCents: row.amountCents }),
        },
        exclusions: reviewedExpenseExclusionsForMonth({
          entries: snapshot.exclusions,
          month: snapshot.month,
          payeeId: account.id,
        }),
      })
    } catch (error) {
      blocked.push({
        username: row.username,
        amountCents: row.amountCents,
        outcome: "blocked",
        reason:
          error instanceof Error
            ? error.message
            : "Recipient verification failed",
      })
    }
  }
  const history = await readAuthenticatedExpenseHistory()
  const rows = await runSponsorshipBatch(
    { month: snapshot.month, candidates, blocked, operation },
    {
      list: async (plan) =>
        history.map((expense) => normalizeExpense({ expense, plan })),
      readLedger: (plan) =>
        new GithubLedgerStore(plan.githubId, {
          month: plan.month,
          readOnly: true,
        }).read(),
      assertSnapshot: () => assertLivePayoutSnapshotCurrent({ snapshot }),
      send: async ({ plan, exclusions }) =>
        sendExpenseOnce({
          plan,
          ledger: new GithubLedgerStore(plan.githubId, { month: plan.month }),
          excludedIds: new Set(exclusions.map((entry) => entry.id)),
          remote: {
            list: async () => {
              const expenses = await listAuthenticatedExpenses(plan)
              verifyReviewedExpenseExclusions({
                expenses,
                exclusions,
                month: plan.month,
              })
              return expenses
            },
            create: async () => {
              await assertLivePayoutSnapshotCurrent({ snapshot })
              return createMonthlySponsorshipInvitation({ plan })
            },
          },
        }),
      checkpoint: async (rows) => {
        fs.writeFileSync(
          `${directory}/results.json`,
          JSON.stringify({ ...manifest, rows }, null, 2) + "\n",
        )
        fs.writeFileSync(
          `${directory}/summary.md`,
          renderSponsorshipBatch({
            month: snapshot.month,
            operation,
            csvSha256: snapshot.csvSha256,
            rows,
          }),
        )
      },
    },
  )
  const summary = renderSponsorshipBatch({
    month: snapshot.month,
    operation,
    csvSha256: snapshot.csvSha256,
    rows,
  })
  console.log(summary)
  if (process.env.GITHUB_STEP_SUMMARY)
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary)
  if (rows.some((row) => row.outcome === "blocked")) process.exitCode = 1
}
if (import.meta.main)
  main().catch((error) => {
    console.error(error.message)
    process.exitCode = 1
  })
