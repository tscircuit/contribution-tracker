import fs from "node:fs"
import {
  sponsorshipMonthOptions,
  updateSponsorshipMonthOptions,
} from "../lib/sponsorship-month-options"

function main() {
  const workflowPath = ".github/workflows/sponsorship-payouts.yml"
  const workflow = fs.readFileSync(workflowPath, "utf8")
  const options = sponsorshipMonthOptions({
    filenames: fs.readdirSync("sponsorships"),
  })
  const updated = updateSponsorshipMonthOptions({ workflow, options })
  if (updated !== workflow) fs.writeFileSync(workflowPath, updated)
  console.log(`Payout month options: ${options.join(", ")}`)
}
if (import.meta.main) main()
