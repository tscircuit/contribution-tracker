import { assertInvoiceSendingEnabled } from "../lib/sponsorship-payout-policy"
import { expect, test } from "bun:test"
import {
  resolvePayoutMonth,
  assertPayoutAuthorization,
  assertProtectedPayoutEnvironment,
  type PayoutEnvironmentPolicy,
} from "../lib/sponsorship-payout-policy"

const now = new Date("2027-02-10T00:00:00Z")
const authorization = {
  repository: "tscircuit/contribution-tracker",
  ref: "refs/heads/main",
  event: "workflow_dispatch",
  actorId: "1910070",
  triggeringActorId: "54582525",
  workflowSha: "a".repeat(40),
  mainSha: "a".repeat(40),
}
function environment(): PayoutEnvironmentPolicy {
  return {
    protection_rules: [
      {
        type: "required_reviewers",
        prevent_self_review: true,
        reviewers: [
          { type: "User", reviewer: { id: 1910070 } },
          { type: "User", reviewer: { id: 54582525 } },
        ],
      },
    ],
    deployment_branch_policy: {
      protected_branches: false,
      custom_branch_policies: true,
    },
  }
}
const branches = { branch_policies: [{ name: "main", type: "branch" }] }

test("latest resolves to the completed UTC month and handles year rollover", () => {
  expect(resolvePayoutMonth({ now })).toBe("2027-01")
  expect(
    resolvePayoutMonth({ month: "", now: new Date("2027-01-01T00:00:00Z") }),
  ).toBe("2026-12")
  expect(resolvePayoutMonth({ month: "2026-12", now })).toBe("2026-12")
})

test("November is skipped rather than falling back to an older payment month", () => {
  expect(() =>
    resolvePayoutMonth({
      month: "latest",
      now: new Date("2026-12-20T00:00:00Z"),
    }),
  ).toThrow("November 2026 is skipped")
  expect(() => resolvePayoutMonth({ month: "2026-11", now })).toThrow(
    "start with 2026-12",
  )
})

test("current/future months and malformed paths cannot become a payout period", () => {
  for (const month of [
    "2027-02",
    "2027-03",
    "2026-13",
    "2026-00",
    "../../secret",
    "2026-9",
  ])
    expect(() => resolvePayoutMonth({ month, now })).toThrow()
})

test("both the original and rerunning actors must have authorized immutable IDs", () => {
  expect(() => assertPayoutAuthorization(authorization)).not.toThrow()
  expect(() =>
    assertPayoutAuthorization({
      ...authorization,
      actorId: "54582525",
      triggeringActorId: "1910070",
    }),
  ).not.toThrow()
  expect(() =>
    assertPayoutAuthorization({ ...authorization, actorId: "999" }),
  ).toThrow("Only seveibar and Abse2001")
  expect(() =>
    assertPayoutAuthorization({ ...authorization, triggeringActorId: "999" }),
  ).toThrow("Only seveibar and Abse2001")
})

test("forks, feature branches, automatic events and stale reruns fail authorization", () => {
  for (const overrides of [
    { repository: "someone/fork" },
    { ref: "refs/heads/feature" },
    { event: "push" },
    { mainSha: "b".repeat(40) },
    { workflowSha: undefined },
  ])
    expect(() =>
      assertPayoutAuthorization({ ...authorization, ...overrides }),
    ).toThrow()
})

test("environment requires both named reviewers, a second-person approval and main-only branches", () => {
  expect(() =>
    assertProtectedPayoutEnvironment({ environment: environment(), branches }),
  ).not.toThrow()
  expect(() =>
    assertProtectedPayoutEnvironment({ environment: {}, branches }),
  ).toThrow("required reviewers")
  const selfReview = environment()
  selfReview.protection_rules![0].prevent_self_review = false
  expect(() =>
    assertProtectedPayoutEnvironment({ environment: selfReview, branches }),
  ).toThrow("prevent self-review")
  const outsider = environment()
  outsider.protection_rules![0].reviewers!.push({
    type: "User",
    reviewer: { id: 999 },
  })
  expect(() =>
    assertProtectedPayoutEnvironment({ environment: outsider, branches }),
  ).toThrow()
  expect(() =>
    assertProtectedPayoutEnvironment({
      environment: environment(),
      branches: { branch_policies: [{ name: "*", type: "branch" }] },
    }),
  ).toThrow("main branch")
  expect(() =>
    assertProtectedPayoutEnvironment({
      environment: environment(),
      branches: { branch_policies: [{ name: "main", type: "tag" }] },
    }),
  ).toThrow("main branch")
})

test("production sending is opt-in after the admin-reviewed preview", () => {
  expect(() =>
    assertInvoiceSendingEnabled({ operation: "preview" }),
  ).not.toThrow()
  for (const enabled of [undefined, "", "false", "TRUE"]) {
    expect(() =>
      assertInvoiceSendingEnabled({ operation: "send_invoices", enabled }),
    ).toThrow("Invoice sending is disabled")
  }
  expect(() =>
    assertInvoiceSendingEnabled({
      operation: "send_invoices",
      enabled: "true",
    }),
  ).not.toThrow()
})
