export const PAYOUT_ENVIRONMENT = "opencollective-payouts"
export const PAYOUT_REPOSITORY = "tscircuit/contribution-tracker"
export const AUTHORIZED_PAYOUT_ACTOR_IDS = ["1910070", "54582525"] as const
export const FIRST_PRODUCTION_PAYOUT_MONTH = "2026-12"

export function resolvePayoutMonth({
  month = "latest",
  now = new Date(),
}: { month?: string; now?: Date } = {}) {
  const currentMonth = now.toISOString().slice(0, 7)
  const selectedMonth =
    !month.trim() || month.trim() === "latest"
      ? new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1))
          .toISOString()
          .slice(0, 7)
      : month.trim()
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(selectedMonth))
    throw new Error("Choose a contribution month in YYYY-MM format, or latest")
  if (selectedMonth < FIRST_PRODUCTION_PAYOUT_MONTH)
    throw new Error(
      `November 2026 is skipped. Production payouts start with ${FIRST_PRODUCTION_PAYOUT_MONTH}; choose it after that month is complete`,
    )
  if (selectedMonth >= currentMonth)
    throw new Error("Only completed contribution months can be paid")
  return selectedMonth
}

export function assertPayoutAuthorization({
  repository,
  ref,
  event,
  actorId,
  triggeringActorId,
  workflowSha,
  mainSha,
}: {
  repository?: string
  ref?: string
  event?: string
  actorId?: string
  triggeringActorId?: string
  workflowSha?: string
  mainSha?: string
}) {
  const authorizedIds: readonly string[] = AUTHORIZED_PAYOUT_ACTOR_IDS
  if (
    repository !== PAYOUT_REPOSITORY ||
    ref !== "refs/heads/main" ||
    event !== "workflow_dispatch"
  )
    throw new Error(
      "Production payouts require a manual run on the contribution-tracker main branch",
    )
  if (
    !actorId ||
    !triggeringActorId ||
    !authorizedIds.includes(actorId) ||
    !authorizedIds.includes(triggeringActorId)
  )
    throw new Error(
      "Only seveibar and Abse2001 can run or rerun production payouts",
    )
  if (!workflowSha || !mainSha || workflowSha !== mainSha)
    throw new Error(
      "Main has changed since this run was initiated. Start a new run to use the current CSV and code",
    )
}

export interface PayoutEnvironmentPolicy {
  protection_rules?: Array<{
    type: string
    prevent_self_review?: boolean
    reviewers?: Array<{ type: string; reviewer: { id: number } }>
  }>
  deployment_branch_policy?: {
    protected_branches: boolean
    custom_branch_policies: boolean
  } | null
}

export function assertProtectedPayoutEnvironment({
  environment,
  branches,
}: {
  environment: PayoutEnvironmentPolicy
  branches: { branch_policies: Array<{ name: string; type?: string }> }
}) {
  const reviewers = environment.protection_rules?.find(
    (rule) => rule.type === "required_reviewers",
  )
  const ids =
    reviewers?.reviewers?.map((entry) => String(entry.reviewer.id)) ?? []
  if (
    reviewers?.prevent_self_review !== true ||
    ids.length !== AUTHORIZED_PAYOUT_ACTOR_IDS.length ||
    !AUTHORIZED_PAYOUT_ACTOR_IDS.every((id) => ids.includes(id)) ||
    reviewers.reviewers?.some((entry) => entry.type !== "User")
  )
    throw new Error(
      "Configure the opencollective-payouts environment with seveibar and Abse2001 as required reviewers and prevent self-review",
    )
  if (
    !environment.deployment_branch_policy?.custom_branch_policies ||
    environment.deployment_branch_policy.protected_branches ||
    branches.branch_policies.length !== 1 ||
    branches.branch_policies[0].name !== "main" ||
    branches.branch_policies[0].type !== "branch"
  )
    throw new Error(
      "Restrict the opencollective-payouts environment to the main branch only",
    )
}

export function assertInvoiceSendingEnabled({
  operation,
  enabled,
}: { operation: "preview" | "send_invoices"; enabled?: string }) {
  if (operation === "send_invoices" && enabled !== "true")
    throw new Error(
      "Invoice sending is disabled. Complete a successful production preview, then ask an admin to enable OPENCOLLECTIVE_INVOICES_ENABLED in the protected environment",
    )
}
