import { expect, test } from "bun:test"
import { CachedOctokit } from "../lib/data-retrieval/cachedOctokit"

const pullListParams = () => ({
  owner: "tscircuit",
  repo: `retry-test-${crypto.randomUUID()}`,
})

test.failing("retries a transient 504 when listing pull requests", async () => {
  let calls = 0
  const client = new CachedOctokit({
    request: {
      fetch: async () => {
        calls++
        return calls === 1
          ? new Response("", { status: 504 })
          : Response.json([{ number: 123 }])
      },
    },
  })

  const params = pullListParams()
  const result = await client.pulls.list(params)
  expect(result.data.map((pr) => pr.number)).toEqual([123])
  expect(calls).toBe(2)

  // Successful retry is cached, not the error response.
  expect((await client.pulls.list(params)).data).toEqual(result.data)
  expect(calls).toBe(2)
})

test("does not retry a permanent authentication error", async () => {
  let calls = 0
  const client = new CachedOctokit({
    request: {
      fetch: async () => {
        calls++
        return Response.json({ message: "Unauthorized" }, { status: 401 })
      },
    },
  })

  await expect(client.pulls.list(pullListParams())).rejects.toMatchObject({
    status: 401,
  })
  expect(calls).toBe(1)
})

test("does not retry comment creation on a 504", async () => {
  let calls = 0
  const client = new CachedOctokit({
    request: {
      fetch: async () => {
        calls++
        return new Response("", { status: 504 })
      },
    },
  })

  await expect(
    client.issues.createComment({
      ...pullListParams(),
      issue_number: 123,
      body: "test",
    }),
  ).rejects.toMatchObject({ status: 504 })
  expect(calls).toBe(1)
})
