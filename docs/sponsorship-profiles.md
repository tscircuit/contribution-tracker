# Add your Open Collective profile

Edit [`sponsorship-profiles.json`](../sponsorship-profiles.json) and replace `null`
under your GitHub username with your public Open Collective profile link:

```json
{
  "your-github-username": {
    "openCollectiveProfileUrl": "https://opencollective.com/your-profile"
  }
}
```

1. Sign in to Open Collective and copy your personal profile's URL. Your Open
   Collective username can differ from your GitHub username.
2. Find your existing GitHub username in the file, or add an entry using the same
   username shown in the [sponsorship CSVs](../sponsorships).
3. Set `openCollectiveProfileUrl` to your own public profile URL and open a PR.
   Leave other contributors' entries unchanged.

For a real example, Abse2001's GitHub account maps to the Open Collective profile
[opencollective.com/abse](https://opencollective.com/abse):

```json
{
  "Abse2001": {
    "openCollectiveProfileUrl": "https://opencollective.com/abse"
  }
}
```

To make this change on GitHub without a local checkout, open
[`sponsorship-profiles.json`](../sponsorship-profiles.json), click the pencil icon
(**Edit this file**), update your entry, and use **Commit changes** to propose the
change on a new branch and open a pull request. Use your own profile URL rather
than copying the example's URL.

`null` means the profile has not been provided. The initial entries come from the
September and October 2026 sponsorship CSVs; contributors not listed can add
themselves. The list is registration data, not a list of sponsorship eligibility.

Only add a public profile link. Keep bank, identity, and tax details in Open
Collective's private forms. Maintainers should review profile changes because the
mapping will identify future expense recipients.

Adding a profile does not run the workflow or create an expense. Profile changes
need maintainer review because the mapping identifies expense recipients. Existing
GitHub identity handling and Discord registration in `users.json` are unchanged.

## Open Collective Sponsorships (manual only)

Open **Actions → Open Collective Sponsorships → Run workflow**, selecting **main**.
The same workflow remains manual-only and restricted to October 2026.

This existing Action remains report-only. It never creates expenses or sends
invitations. Use the existing test workflow below when you explicitly want to
create an invoice for a selected recipient.

### Reporting

The Action reads `sponsorships/2026-10.csv` and `sponsorship-profiles.json`, verifies
GitHub numeric IDs against the October overviews, and resolves public Open
Collective account IDs. It rejects duplicate JSON keys before parsing discards
them, duplicate recipients, invalid URLs/amounts, changed identities, and failed
profile lookups. It never matches display names or assumes usernames match across
platforms. Profile existence is not proof of ownership.

The summary and `matches.json` list only contributors with resolved profiles.
Missing profiles are counted but excluded from rows and the matched total.
`totalCents` is the matched amount; `sourceTotalCents` is the full CSV total.
`confirmedPaidCents` and `paymentReviewTotalCents` explain the headline review
total. Confirmed fully paid sponsorships are excluded from that review total;
pending, partial, unknown payments and ownership still require review.

The public expense scan covers all creation dates. Recipient ID plus exact
references identify contribution months, regardless of when payment happens:

- `tscircuit-contributors:github:<numeric-id>:sponsorship:2026-10`
- `tscircuit-2026-10-<github-username>` (legacy reference)

Expense links show their own status, currency, and amount. An unassigned
`PAID: USD 10.00 (contribution month unverified)` does not mean the full October
sponsorship was paid. Unknown periods, partial amounts, and multiple matching
expenses need review. Public visibility can hide drafts/references; missing
visible evidence is **unknown**, not proof of nonpayment. Incomplete public scans
are discarded and marked unavailable. The sender uses a separate authenticated
scan and does not rely on this public payment evidence to authorize creation.

Download `sponsorship-profile-matches-2026-10` from the run's Artifacts section.
The normal table is a pre-send snapshot. Sending appends an explicit result and
expense link to the summary and records `sendResult` in JSON.

### Select a recipient in the existing test workflow

The existing API test workflow is now named **Open Collective Sponsorship Test**.
It has two manual operations:

- `check_api` (default): authenticate and preview all October sponsorships, without creating anything. The job summary lists each linked contributor's CSV amount, confirmed October payment, remaining amount, status, and existing expense links. Download `sponsorship-preview-2026-10` for the JSON report and summary.
- `create_invoice`: enter a contributor's GitHub username in **recipient** to
  create one invoice for that contributor's October 2026 sponsorship. The input
  must match a sponsorship CSV row and registered profile. There is no default
  recipient or named recipient hardcoded in the sender.

Select **main**. The workflow name is generic; the selected username and operation
are explicit in the inputs, run title, and result. Choosing `create_invoice` is an
external write and requests an invitation. It never approves or pays the expense.

The sender reuses the existing `OPENCOLLECTIVE_TOKEN` secret, with expenses scope
and collective-admin access to inspect all drafts. No secrets are added or changed.
The Actions token has contents-write permission only in the creation job, to
maintain the ledger; the read-only test retains contents-read permission.

The saved Open Collective account is used as-is. Incognito profiles may not have
email recipients, so notification delivery is not guaranteed; the expense link
is reported for manual follow-up. No email addresses are collected.

The amount comes from the selected contributor's October CSV row, not a coded
price. Each merged PR from the same payout weeks gets a line item weighted by
`2 ** (stars - 1)`, with exact cent allocation to the CSV total.

The mutation uses `skipInvite: false`, so this is not a silent draft. Open Collective is asked to invite the selected contributor to finish his private details and submit
the expense;
Open Collective generates the final invoice after submission. No PDF attachment
is generated by the Action. A successful response confirms expense creation and
that the email was requested, **not inbox delivery**. Reruns do not resend the
invitation automatically.

### Duplicate prevention and recovery

The workflow serializes runs. Its Actions token needs `contents: write` for a
separate `opencollective-expense-ledger` branch; it does not commit to main.
Do not delete the ledger branch or reset its records.

The permanent key combines payer, immutable GitHub contributor ID, sponsorship
purpose, and contribution month. A full authenticated scan checks drafts and
submitted expenses before creating anything. An existing October invoice blocks
a second October invoice even when paid later. Another contribution month
is a different key. Existing rejected/canceled invoices also stop automatic
replacement and need reconciliation.

Expenses with unknown periods block sending unless explicitly reviewed. The historical test-expense exclusions are scoped to September 2026 and do not apply to October. Never copy an earlier month's one-time exception into a new payment month automatically. Known September sponsorship references do not settle or block October; unassigned expenses still require review. Explicitly reviewed prior payments can be recorded separately in `excludedPriorExpenses`, scoped to the contribution month and verified expense ID, payee, paid status, currency and amount. Both preview and sender verify the same records before excluding them. A current-month sponsorship reference can never be bypassed with a prior-payment exclusion.

An atomic ledger reservation is saved **before** the creation mutation. The
confirmed expense ID is saved afterward. A timeout, failed confirmation write,
changed plan/recipient, incomplete visibility, or ledger conflict never causes a
blind retry. Reruns reconcile a visible existing invoice; if the attempt remains
uncertain they stop for manual review. This prevents automated retries from
creating duplicates but cannot make unrelated manual payments idempotent.

The ledger records invoice creation and invitation-request status, not delivery
receipts or payout credentials. If an email is missing, check Open Collective;
do not delete the reservation and retry the invoice.

### Verification and diagnostics

Run `bun test tests/sponsorship-expense-send.test.ts` for offline sending tests.
The matching/reporting tests also remain offline with mocked API responses. Do
not run `scripts/send-selected-sponsorship.ts` merely to test it: it performs writes
when the configured main-branch environment, recipient input, and existing secrets
are present.

HTTP lookups use an application User-Agent and safe hostname/status diagnostics.
Only a specific GitHub integration-permission denial for a public user GET may
retry without credentials; rate limits and other access failures stop the lookup.
Creation mutations are never retried automatically. Error bodies, tokens, query
strings, and private response bodies are not printed.

### October payment preview

Both **Open Collective Sponsorships** and the test workflow's **check_api** operation use the same read-only preview script. Amounts come from `sponsorships/2026-10.csv`, the same source used by `create_invoice`, rather than a separate historical review file. Matching reports are checked against the current CSV and profile hashes before previewing.

The preview uses the existing `OPENCOLLECTIVE_TOKEN` secret with collective-admin visibility to inspect received expenses, including drafts. It checks the October contribution reference and verified recipient, regardless of creation or payment date. A confirmed October payment at least as large as the CSV amount settles the sponsorship. Unrelated test payments do not settle October.

The table includes paid contributors as well as outstanding contributors. It shows the sponsorship amount, confirmed October paid amount, remaining amount, payment status, existing October expense links, and reviewed prior-payment links. Missing profiles are listed separately and omitted from payout totals.

- **Ready to invoice:** unpaid sponsorships with no conflicting expense evidence.
- **Requires review:** existing/pending invoices, partial payments, or expenses with unverified contribution periods. These are not included in the ready total.
- **Paid:** fully settled October sponsorships, with zero remaining amount.

A failed or incomplete authenticated lookup stops the preview; it never treats unavailable payment history as proof of nonpayment. A preview does not authorize another invoice when an existing period expense blocks sending.

Find the table in the run's **Summary**, or download its artifact for `summary.md`, `matches.json` and `preview.json`. Leave **recipient** empty for `check_api`; it previews everyone with a matched profile. Choose the separate **create_invoice** option and enter a GitHub username only when you intend to create that person's real expense and request an invitation. Neither operation automatically approves or pays an expense.
