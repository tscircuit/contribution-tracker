# Production sponsorship payouts

Use **Actions → Sponsorship Payouts → Run workflow** on **main**. The previous September/October test and matching workflows are retired.

- **Month:** select an available month from the dropdown, or leave `latest` to select the last completed UTC calendar month. January resolves to the previous December. November 2026 is skipped; the first production contribution month is December 2026. During December, `latest` resolves to skipped November and stops. December becomes selectable once it is complete.
- **Operation:** `preview` checks everyone without creating invoices. `send_invoices` creates expense invitations for all eligible CSV rows in one run. There is no recipient input.

This creates Open Collective expense invitations, with notification requested. Contributors still complete their private payout details and submit their expenses; approval and money transfers happen in Open Collective.

## Source amounts and approval

Publish the selected month's `sponsorships/YYYY-MM.csv` first. The workflow reads the current committed CSV, including staff adjustments, and uses its USD amounts directly. It does not run the exporter, recalculate points, infer missing amounts, or fall back to another month's CSV. Registered recipient profiles and complete weekly overviews/PR analyses are also required for identity verification and invoice itemization.

The first job verifies the actor and environment configuration, then lists the CSV amounts in its Summary. Review that table before approving the protected job. The second job rechecks authorization and verifies the CSV, profile mapping and reviewed-expense configuration against that snapshot. Each artifact records the source commit and file hashes. Sources are checked again before creation, including a fresh authenticated lookup of live `main` immediately before each invitation. If staff merge any change during the batch, remaining invitations stop even when the runner’s local files are unchanged.

If main changes while approval is pending, start a new workflow run. Rerunning an older commit is rejected so an outdated run cannot bypass a staff edit. Edits made after an invoice already exists require reconciliation; the workflow never silently replaces that invoice or sends an automatic difference.

November's CSV export is skipped. The existing exporter can generate December and later CSVs normally. Payment runs only consume published CSVs.

## One-time repository admin setup

The workflow refuses to proceed until the protected environment is configured. Repository write access alone cannot configure this; a repository or organization admin must complete these steps.

1. Open **Settings → Environments** and create **`opencollective-payouts`**.
2. Add **`seveibar`** and **`Abse2001`** as required reviewers. Enable **Prevent self-review**. The other authorized reviewer approves a run; the initiator cannot approve their own deployment. Disable administrator bypass where offered.
3. Under deployment branches and tags, choose **Selected branches and tags** and add the **branch `main` only**. Do not add a wildcard or tag rule.
4. Create a fresh Open Collective personal token belonging to a collective admin, with the expenses scope. Store it only as the environment secret **`SPONSORSHIP_OPENCOLLECTIVE_TOKEN`**. Do not create a repository-level secret with that name.
5. Remove the old repository-level **`OPENCOLLECTIVE_TOKEN`** and revoke its Open Collective token. Leaving an active payment token available to every repository workflow would undermine the environment protection. GitHub does not let you read back an existing secret to move it.

The allowlist uses immutable GitHub user IDs: `seveibar` (`1910070`) and `Abse2001` (`54582525`). Both the original actor and the actor initiating a rerun must be authorized. Forks, other branches and automatic events are rejected. The CSV-review job has read-only repository permissions; only the protected processing job has contents-write permission to maintain the invoice ledger.

### Adding an authorized operator

Staff can review and approve changes under the repository’s normal PR process; no CODEOWNERS requirement is added. To authorize another payout operator, merge a PR updating `AUTHORIZED_PAYOUT_ACTOR_IDS` in `lib/sponsorship-payout-policy.ts` and the matching actor-ID condition in `.github/workflows/sponsorship-payouts.yml`. Use their immutable GitHub user ID and update the authorization tests and this guide. A repository admin must also add that person to the `opencollective-payouts` environment’s required reviewers. The runtime verifies that the reviewer list matches the authorized IDs, so both configurations must agree before payouts can proceed.

Merging a PR does not itself authorize its author or reviewer to run payouts. Only the explicitly configured operators can initiate or rerun them.

In a public repository, other people can still view the workflow and its public reports. GitHub does not offer a private individual workflow here, and other users with write access may see the Run workflow button. The allowlist prevents their runs from performing payouts. Organization/repository administrators retain control over repository settings.

## Duplicate protection and results

Every invoice key includes the payer, immutable contributor ID and contribution month. The existing ledger records a reservation before creation and the expense ID afterward. The month is part of the ledger path, so paying one month does not settle another.

The batch checks authenticated expense history for all candidates before creating anything. Paid and existing period invoices are skipped. Missing profiles, conflicting identities, edited existing plans, partial payments, hidden records, unassigned expenses and unresolved earlier attempts are reported for review. Only explicitly reviewed expense IDs scoped to this contribution month may be excluded, after their status, payee, currency and amount are verified again.

Invitations are processed sequentially within one workflow run. A blocked recipient does not prevent other eligible recipients from being processed. Results are checkpointed after each creation, and an uncertain request is never blindly retried. A rerun reconciles confirmed existing invoices instead of creating or emailing them again.

Download the `sponsorship-payouts-YYYY-MM-RUN-ATTEMPT` artifact for `manifest.json`, `results.json` and `summary.md`. The summary distinguishes ready, created, paid, existing and blocked rows. A run with blocked rows finishes with a failure status even if other invitations were created; inspect the per-contributor results before starting another run. If sources change during processing, remaining creations stop and previous ledger records are retained.

Do not delete earlier September/October ledgers or expenses when retiring the old workflows. They remain the historical duplicate-protection evidence.

## Preview before sending

Run `preview` and review the contributor amounts and reconciliation results before selecting `send_invoices`. There is no environment-variable sending switch. Both operations require an authorized original/rerun actor, main-only execution and protected-environment approval; sending also checks live main before each invitation and retains duplicate protection. Preview does not create invitations.

Preflight fetches the collective’s paginated expense history once and normalizes that shared snapshot separately for each recipient, preserving draft-recipient matching. Sending retains a fresh scan immediately before each recipient’s reservation/reconciliation to catch expenses created since preflight. This reduces preview and preflight API calls without using stale history to authorize a creation.

## Month dropdown updates

The dropdown offers `latest` plus up to six published, completed months from December 2026 onward, newest first. Older months, partial current months, future months and supplemental CSVs are omitted. With no eligible CSV yet, only `latest` appears; its existing validation still rejects skipped or unpublished months.

**Update Payout Month Options** opens or refreshes a PR when the list changes. It runs after successful CSV-generation workflows, when CSVs are pushed to main, daily (to include a newly completed month), or manually. A staff member merges that PR to publish the new choices in GitHub’s Run workflow form. No invoice or payment token is used. CSV-generation workflows are retained because they only generate CSVs; the retired Open Collective test and matching workflows remain removed, and Sponsorship Payouts is the only invoice-sending workflow.

The maintenance workflow uses a dedicated fine-grained GitHub personal access token, stored as the repository Actions secret **`PAYOUT_MONTH_OPTIONS_GITHUB_TOKEN`**. Create it with resource owner **tscircuit**, repository access limited to **contribution-tracker**, and these repository permissions:

- **Contents: Read and write** — commit the dropdown change to the automation branch.
- **Pull requests: Read and write** — open or update the dropdown PR.
- **Workflows: Read and write** — permit changes to the payout workflow file.
- **Metadata: Read-only** — GitHub includes this automatically.

No organization permissions or other repository permissions are needed. Choose an expiration and renew the secret before it expires; organization approval may be required. Add the secret under **Settings → Secrets and variables → Actions → New repository secret**. Do not reuse this token for Bunaider or other automation, and do not expand the shared bot token’s permissions. Repository-scoped permissions cannot restrict this credential to a single workflow file; staff still review the generated PR before merging. This GitHub token is separate from the protected Open Collective payment token.

The default `GITHUB_TOKEN` cannot push workflow-file changes. If the dedicated credential is unavailable, run `bun scripts/update-sponsorship-month-options.ts` locally and submit the resulting workflow diff through the normal PR process.

When migrating from the previous setup, create/configure the **`opencollective-payouts`** environment with the same reviewers, prevent-self-review and main-only deployment policy. Move the token by adding a fresh `SPONSORSHIP_OPENCOLLECTIVE_TOKEN` environment secret there. The old environment is no longer used. No sending-enable variable is required; any previously configured sending-enable variables can be removed. No environment settings are changed automatically by this PR.
