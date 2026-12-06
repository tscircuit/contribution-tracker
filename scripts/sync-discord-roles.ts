import fs from "fs"
import path from "path"
import { Client, type Role, WebhookClient } from "discord.js"

// ----- Role definitions ----- //

// All-Time roles (by score)
// Keep only the single highest permanent tier ever reached; remove any lower-tier duplicates.
export const ALL_TIME_ROLE_NAMES = [
  "New Contributor",
  "Contributor",
  "Try Hard",
  "Hero",
  "King",
  "Legend",
] as const
export type AllTimeRoleName = (typeof ALL_TIME_ROLE_NAMES)[number]

// Weekly roles (by stars)
// Fully synced each week: only the single highest weekly role for the current stars value.
export const WEEKLY_ROLE_NAMES = ["⭐", "⭐⭐", "⭐⭐⭐", "👑", "👑👑"] as const
export type WeeklyRoleName = (typeof WEEKLY_ROLE_NAMES)[number]

export type DiscordRoleRef = Pick<Role, "id" | "name">

// ----- Helper function for All-Time roles ----- //

export function getAllTimeRoleName(score: number): AllTimeRoleName | null {
  if (score >= 100) return "Legend"
  if (score >= 75) return "King"
  if (score >= 50) return "Hero"
  if (score >= 30) return "Try Hard"
  if (score >= 10) return "Contributor"
  if (score >= 3) return "New Contributor"
  return null
}

export function planDiscordRoleChanges<TRole extends DiscordRoleRef>({
  score,
  stars,
  currentRoles,
  allTimeRoles,
  weeklyRoles,
}: {
  score: unknown
  stars: unknown
  currentRoles: TRole[]
  allTimeRoles: Partial<Record<AllTimeRoleName, TRole>>
  weeklyRoles: Partial<Record<WeeklyRoleName, TRole>>
}): {
  allTimeRolesToAdd: TRole[]
  allTimeRolesToRemove: TRole[]
  weeklyRolesToAdd: TRole[]
  weeklyRolesToRemove: TRole[]
} {
  const currentAllTimeRoles = currentRoles.filter((role) =>
    ALL_TIME_ROLE_NAMES.includes(role.name as AllTimeRoleName),
  )
  const currentAllTimeRoleIds = new Set(currentAllTimeRoles.map((r) => r.id))

  let highestCurrentAllTimeRole: TRole | undefined
  let highestCurrentAllTimeIndex = -1
  for (const role of currentAllTimeRoles) {
    const idx = ALL_TIME_ROLE_NAMES.indexOf(role.name as AllTimeRoleName)
    if (idx > highestCurrentAllTimeIndex) {
      highestCurrentAllTimeIndex = idx
      highestCurrentAllTimeRole = role
    }
  }

  const scoreRoleName =
    typeof score === "number" ? getAllTimeRoleName(score) : null
  const scoreRoleIndex = scoreRoleName
    ? ALL_TIME_ROLE_NAMES.indexOf(scoreRoleName)
    : -1
  const scoreRole = scoreRoleName ? allTimeRoles[scoreRoleName] : undefined

  // Never downgrade permanent all-time tier; fall back to existing highest if guild lacks the new role.
  const targetAllTimeRole =
    scoreRoleIndex > highestCurrentAllTimeIndex && scoreRole
      ? scoreRole
      : highestCurrentAllTimeRole

  const allTimeRolesToAdd =
    targetAllTimeRole && !currentAllTimeRoleIds.has(targetAllTimeRole.id)
      ? [targetAllTimeRole]
      : []
  const allTimeRolesToRemove = targetAllTimeRole
    ? currentAllTimeRoles.filter((role) => role.id !== targetAllTimeRole.id)
    : []

  const targetWeeklyRole =
    typeof stars === "string" &&
    WEEKLY_ROLE_NAMES.includes(stars as WeeklyRoleName)
      ? weeklyRoles[stars as WeeklyRoleName]
      : undefined
  const desiredWeeklyRoles = targetWeeklyRole ? [targetWeeklyRole] : []

  const currentWeeklyRoles = currentRoles.filter((role) =>
    WEEKLY_ROLE_NAMES.includes(role.name as WeeklyRoleName),
  )
  const currentWeeklyRoleIds = new Set(currentWeeklyRoles.map((r) => r.id))
  const desiredWeeklyRoleIds = new Set(desiredWeeklyRoles.map((r) => r.id))
  const weeklyRolesToRemove = currentWeeklyRoles.filter(
    (role) => !desiredWeeklyRoleIds.has(role.id),
  )
  const weeklyRolesToAdd = desiredWeeklyRoles.filter(
    (role) => !currentWeeklyRoleIds.has(role.id),
  )

  return {
    allTimeRolesToAdd,
    allTimeRolesToRemove,
    weeklyRolesToAdd,
    weeklyRolesToRemove,
  }
}

// ----- Crown notification function ----- //
async function notifyCrownWinner(username: string, githubUsername: string) {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL
  if (!webhookUrl) {
    console.warn(
      "[Crown Notification] Discord webhook URL not configured - skipping crown notification",
    )
    return
  }

  const discordWebhook = new WebhookClient({ url: webhookUrl })

  const message = `
## 👑👑 **Weekly Crown Winner!** 👑👑

🎉 Congratulations [${username}](<https://github.com/${githubUsername}>) for being crowned this week's top contributor!

> Your outstanding contributions have earned you the highest weekly honor. Keep up the amazing work! 🚀
`.trim()

  try {
    await discordWebhook.send(message)
    console.log(
      `[Crown Notification] Crown notification sent for ${username}! 👑`,
    )
  } catch (error) {
    console.error(
      `[Crown Notification] Failed to send crown notification: ${error}`,
    )
  }
}

// ----- Data loading functions ----- //

function loadContributionData(): Record<string, any> {
  const contributionsDir = path.join(process.cwd(), "contribution-overviews")
  const files = fs
    .readdirSync(contributionsDir)
    .filter((file) => file.endsWith(".json"))

  if (files.length === 0) {
    throw new Error("No contribution data found.")
  }

  const latestFile = files.sort().pop()
  console.log("Using data from", latestFile, "\n")
  const filePath = path.join(contributionsDir, latestFile!)
  const fileContent = fs.readFileSync(filePath, "utf-8")
  return JSON.parse(fileContent)
}

function loadUserMappings(): Record<string, string> {
  const filePath = path.join(process.cwd(), "users.json")
  const fileContent = fs.readFileSync(filePath, "utf-8")
  return JSON.parse(fileContent)
}

// ----- Main sync function ----- //

async function syncRoles(client: Client, guildId: string) {
  const guild = await client.guilds.fetch(guildId)
  if (!guild) {
    console.error("Guild not found.")
    return
  }

  const contributionsByUser = loadContributionData()
  const userMappings = loadUserMappings()

  // Fetch all-time roles from the guild
  const allTimeRoles: Record<AllTimeRoleName, Role> = {} as any
  for (const roleName of ALL_TIME_ROLE_NAMES) {
    const role = guild.roles.cache.find((r) => r.name === roleName)
    if (!role) {
      console.warn(`All-Time role '${roleName}' not found.`)
      continue
    }
    allTimeRoles[roleName] = role
  }

  // Fetch weekly roles from the guild
  const weeklyRoles: Record<WeeklyRoleName, Role> = {} as any
  for (const roleName of WEEKLY_ROLE_NAMES) {
    const role = guild.roles.cache.find((r) => r.name === roleName)
    if (!role) {
      console.warn(`Weekly role '${roleName}' not found.`)
      continue
    }
    weeklyRoles[roleName] = role
  }

  console.log("\n")

  // Track crown winners for notifications
  const crownWinners: Array<{ username: string; githubUsername: string }> = []

  // Process each user in the contribution data
  for (const [githubUsername, contributorDetails] of Object.entries(
    contributionsByUser,
  )) {
    // Extract all-time and weekly contribution data:
    // Use 'score' for all-time roles and 'stars' for weekly roles.
    const { score, stars } = contributorDetails

    // Find the Discord user by GitHub username using the userMappings
    const discordId = Object.keys(userMappings).find(
      (id) => userMappings[id].toLowerCase() === githubUsername.toLowerCase(),
    )
    if (!discordId) {
      console.warn(`No Discord ID found for GitHub username ${githubUsername}.`)
      continue
    }

    const discordUser = await guild.members.fetch(discordId).catch(() => null)
    if (!discordUser) {
      console.warn(`Discord user not found for ID ${discordId}.`)
      continue
    }

    const {
      allTimeRolesToAdd,
      allTimeRolesToRemove,
      weeklyRolesToAdd,
      weeklyRolesToRemove,
    } = planDiscordRoleChanges({
      score,
      stars,
      currentRoles: Array.from(discordUser.roles.cache.values()),
      allTimeRoles,
      weeklyRoles,
    })

    // --- Sync All-Time Roles (Keep single highest permanent role) ---
    if (allTimeRolesToRemove.length > 0) {
      await discordUser.roles
        .remove(allTimeRolesToRemove.map((r) => r.id))
        .catch((e) => {
          console.warn(
            `Error removing all-time roles from ${githubUsername} (${discordId}): ${e.message}`,
          )
        })
      console.log(
        `Removed all-time roles [${allTimeRolesToRemove.map((r) => r.name).join(", ")}] from ${githubUsername} (${discordId}).`,
      )
      await Bun.sleep(1000)
    }
    if (allTimeRolesToAdd.length > 0) {
      await discordUser.roles
        .add(allTimeRolesToAdd.map((r) => r.id))
        .catch((e) => {
          console.warn(
            `Error adding all-time roles to ${githubUsername} (${discordId}): ${e.message}`,
          )
        })
      console.log(
        `Added all-time roles [${allTimeRolesToAdd.map((r) => r.name).join(", ")}] to ${githubUsername} (${discordId}).`,
      )
      await Bun.sleep(1000)
    }

    // --- Sync Weekly Roles (Keep single highest weekly role) ---
    if (weeklyRolesToRemove.length > 0) {
      await discordUser.roles
        .remove(weeklyRolesToRemove.map((r) => r.id))
        .catch((e) => {
          console.warn(
            `Error removing weekly roles from ${githubUsername} (${discordId}): ${e.message}`,
          )
        })
      console.log(
        `Removed weekly roles [${weeklyRolesToRemove.map((r) => r.name).join(", ")}] from ${githubUsername} (${discordId}).`,
      )
      await Bun.sleep(1000)
    }
    if (weeklyRolesToAdd.length > 0) {
      await discordUser.roles
        .add(weeklyRolesToAdd.map((r) => r.id))
        .catch((e) => {
          console.warn(
            `Error adding weekly roles to ${githubUsername} (${discordId}): ${e.message}`,
          )
        })
      console.log(
        `Added weekly roles [${weeklyRolesToAdd.map((r) => r.name).join(", ")}] to ${githubUsername} (${discordId}).`,
      )

      // Check if user got the crown (👑) role
      const gotCrown = weeklyRolesToAdd.some((role) => role.name.includes("👑"))
      if (gotCrown) {
        console.log(
          `[Crown Detection] ${githubUsername} earned the crown! 👑👑`,
        )
        crownWinners.push({
          username: discordUser.displayName || discordUser.user.username,
          githubUsername: githubUsername,
        })
      }

      await Bun.sleep(1000)
    }
  }

  // Send crown notifications
  if (crownWinners.length > 0) {
    console.log(
      `[Crown Notification] Sending notifications for ${crownWinners.length} crown winner(s)`,
    )
    for (const winner of crownWinners) {
      await notifyCrownWinner(winner.username, winner.githubUsername)
      await Bun.sleep(2000)
    }
  }
}

// ----- Main function ----- //

async function main() {
  const discordToken = process.env.DISCORD_TOKEN
  const guildId = process.env.DISCORD_GUILD_ID

  if (!discordToken || !guildId) {
    console.error("Missing required environment variables.")
    return
  }

  const client = new Client({ intents: ["Guilds", "GuildMembers"] })

  client.on("ready", async () => {
    console.log(`Logged in as ${client.user?.tag}\n`)
    await syncRoles(client, guildId)
    client.destroy()
  })

  client.login(discordToken)
}

if (import.meta.main) {
  main().catch((err) => {
    console.error("An error occurred:", err)
  })
}

/**
Weekly Role Thresholds:
====================
👑👑: 100+ points
👑: 75+ points
⭐⭐⭐: 50+ points
⭐⭐: 30+ points
⭐: 10+ points

All-Time Role Thresholds:
=====================
Legend: 100+ points
King: 75+ points
Hero: 50+ points
Try Hard: 30+ points
Contributor: 10+ points
New Contributor: 3+ points 
 */
