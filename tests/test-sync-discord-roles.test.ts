import { describe, expect, test } from "bun:test"
import {
  ALL_TIME_ROLE_NAMES,
  type AllTimeRoleName,
  type DiscordRoleRef,
  WEEKLY_ROLE_NAMES,
  type WeeklyRoleName,
  planDiscordRoleChanges,
} from "../scripts/sync-discord-roles"

const allTimeRoles = Object.fromEntries(
  ALL_TIME_ROLE_NAMES.map((name, idx) => [name, { id: `at-${idx}`, name }]),
) as Record<AllTimeRoleName, DiscordRoleRef>

const weeklyRoles = Object.fromEntries(
  WEEKLY_ROLE_NAMES.map((name, idx) => [name, { id: `wk-${idx}`, name }]),
) as Record<WeeklyRoleName, DiscordRoleRef>

describe("planDiscordRoleChanges", () => {
  test("assigns only the single highest weekly and all-time role instead of stacking lower tiers", () => {
    const plan = planDiscordRoleChanges({
      score: 55,
      stars: "⭐⭐⭐",
      currentRoles: [],
      allTimeRoles,
      weeklyRoles,
    })

    expect(plan.allTimeRolesToAdd.map((r) => r.name)).toEqual(["Hero"])
    expect(plan.allTimeRolesToRemove).toEqual([])
    expect(plan.weeklyRolesToAdd.map((r) => r.name)).toEqual(["⭐⭐⭐"])
    expect(plan.weeklyRolesToRemove).toEqual([])
  })

  test("removes stacked lower-tier all-time and weekly roles while upgrading to the new tier", () => {
    const unrelatedRole: DiscordRoleRef = { id: "mod-1", name: "Maintainer" }
    const plan = planDiscordRoleChanges({
      score: 105,
      stars: "👑",
      currentRoles: [
        unrelatedRole,
        allTimeRoles["New Contributor"],
        allTimeRoles.Contributor,
        allTimeRoles["Try Hard"],
        weeklyRoles["⭐"],
        weeklyRoles["⭐⭐"],
        weeklyRoles["⭐⭐⭐"],
      ],
      allTimeRoles,
      weeklyRoles,
    })

    expect(plan.allTimeRolesToAdd.map((r) => r.name)).toEqual(["Legend"])
    expect(plan.allTimeRolesToRemove.map((r) => r.name)).toEqual([
      "New Contributor",
      "Contributor",
      "Try Hard",
    ])
    expect(plan.weeklyRolesToAdd.map((r) => r.name)).toEqual(["👑"])
    expect(plan.weeklyRolesToRemove.map((r) => r.name)).toEqual([
      "⭐",
      "⭐⭐",
      "⭐⭐⭐",
    ])
  })

  test("preserves highest existing permanent all-time role without downgrading and strips lower duplicates", () => {
    const plan = planDiscordRoleChanges({
      score: 12,
      stars: "⭐",
      currentRoles: [
        allTimeRoles["New Contributor"],
        allTimeRoles.Contributor,
        allTimeRoles.Hero,
        weeklyRoles["⭐"],
        weeklyRoles["⭐⭐"],
      ],
      allTimeRoles,
      weeklyRoles,
    })

    expect(plan.allTimeRolesToAdd).toEqual([])
    expect(plan.allTimeRolesToRemove.map((r) => r.name)).toEqual([
      "New Contributor",
      "Contributor",
    ])
    expect(plan.weeklyRolesToAdd).toEqual([])
    expect(plan.weeklyRolesToRemove.map((r) => r.name)).toEqual(["⭐⭐"])
  })

  test("removes all weekly roles when no weekly stars were earned while keeping single highest permanent role", () => {
    const plan = planDiscordRoleChanges({
      score: 0,
      stars: "",
      currentRoles: [allTimeRoles.King, weeklyRoles["⭐"], weeklyRoles["👑👑"]],
      allTimeRoles,
      weeklyRoles,
    })

    expect(plan.allTimeRolesToAdd).toEqual([])
    expect(plan.allTimeRolesToRemove).toEqual([])
    expect(plan.weeklyRolesToAdd).toEqual([])
    expect(plan.weeklyRolesToRemove.map((r) => r.name)).toEqual(["⭐", "👑👑"])
  })

  test("does not strip existing permanent role if upgraded guild role is missing", () => {
    const partialAllTimeRoles = {
      ...allTimeRoles,
      Legend: undefined,
    }
    const plan = planDiscordRoleChanges({
      score: 120,
      stars: "👑👑",
      currentRoles: [allTimeRoles.Contributor, allTimeRoles.King],
      allTimeRoles: partialAllTimeRoles,
      weeklyRoles,
    })

    expect(plan.allTimeRolesToAdd).toEqual([])
    expect(plan.allTimeRolesToRemove.map((r) => r.name)).toEqual([
      "Contributor",
    ])
    expect(plan.weeklyRolesToAdd.map((r) => r.name)).toEqual(["👑👑"])
    expect(plan.weeklyRolesToRemove).toEqual([])
  })
})
