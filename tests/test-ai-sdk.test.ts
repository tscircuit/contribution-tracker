import { expect, spyOn, test } from "bun:test"
import { z } from "zod"
import { generateAiObjectCached } from "../lib/ai-stuff/sdk"

test("generates and caches structured Luna responses with supported settings", async () => {
  const savedApiKey = process.env.OPENAI_API_KEY
  process.env.OPENAI_API_KEY = "test-key"
  const requests: { url: string; body: any }[] = []
  const fetchSpy = spyOn(globalThis, "fetch").mockImplementation((async (
    url,
    init,
  ) => {
    requests.push({ url: String(url), body: JSON.parse(String(init?.body)) })
    return Response.json({
      id: "resp_test",
      created_at: 1,
      model: "gpt-6-luna",
      status: "completed",
      output: [
        {
          type: "message",
          id: "msg_test",
          role: "assistant",
          status: "completed",
          content: [
            {
              type: "output_text",
              text: JSON.stringify({ description: "Test contribution" }),
              annotations: [],
            },
          ],
        },
      ],
      usage: { input_tokens: 10, output_tokens: 5, total_tokens: 15 },
    })
  }) as typeof fetch)

  try {
    const options = {
      prompt: `Evaluate test contribution ${crypto.randomUUID()}`,
      schema: z.object({ description: z.string() }),
      maxOutputTokens: 1024,
    }
    const result = await generateAiObjectCached(options)
    expect(result.object).toEqual({ description: "Test contribution" })
    expect(requests).toHaveLength(1)
    expect(requests[0].url).toBe("https://api.openai.com/v1/responses")
    expect(requests[0].body).toMatchObject({
      model: "gpt-6-luna",
      reasoning: { effort: "low" },
      max_output_tokens: 1024,
      text: { format: { type: "json_schema", strict: true } },
    })
    expect(requests[0].body).not.toHaveProperty("temperature")
    expect(requests[0].body).not.toHaveProperty("top_p")
    expect(requests[0].body).not.toHaveProperty("tools")

    expect((await generateAiObjectCached(options)).object).toEqual(
      result.object,
    )
    expect(requests).toHaveLength(1)

    await generateAiObjectCached({
      ...options,
      providerOptions: { openai: { reasoningEffort: "medium" } },
    })
    expect(requests).toHaveLength(2)
    expect(requests[1].body.reasoning.effort).toBe("medium")

    await generateAiObjectCached({ ...options, maxOutputTokens: 2048 })
    expect(requests).toHaveLength(3)
    expect(requests[2].body.max_output_tokens).toBe(2048)
  } finally {
    fetchSpy.mockRestore()
    if (savedApiKey === undefined) delete process.env.OPENAI_API_KEY
    else process.env.OPENAI_API_KEY = savedApiKey
  }
})
