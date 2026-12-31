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

## Production sponsorship payouts

Use **Actions → Sponsorship Payouts** on **main**. Enter a month as `YYYY-MM`, or leave `latest` for the most recent completed month. November 2026 is skipped; production payouts begin with December 2026.

Choose **preview** to inspect the current CSV amounts and expense history, or **send_invoices** to create invitations for every eligible contributor in that month's CSV. The source is always `sponsorships/YYYY-MM.csv`, including staff edits. Profiles must match the contributor's verified GitHub identity.

Only seveibar and Abse2001 can authorize runs and reruns. The protected `sponsorship-payouts` environment requires the other authorized reviewer's approval before accessing the payment token. The old September/October test actions are removed.

See the [production payout guide](./sponsorship-payouts.md) for the required admin setup, month selection, snapshot validation, batch results and duplicate protection. Creation requests notification; delivery is not guaranteed. Expense approval and transfers remain in Open Collective, and bank/tax details stay in its private forms.
