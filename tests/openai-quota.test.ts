import { APICallError, RetryError } from "ai"
import { expect, test } from "bun:test"
import { isOpenAiQuotaExhausted } from "../lib/ai-stuff/sdk"

function rateLimitError(type: string, code: string) {
  return new APICallError({
    message: "OpenAI request failed",
    url: "https://api.openai.com/v1/chat/completions",
    requestBodyValues: {},
    statusCode: 429,
    data: { error: { type, code } },
  })
}

test("detects exhausted credit even after the AI SDK wraps its retries", () => {
  const error = rateLimitError("insufficient_quota", "credit_balance_exhausted")
  expect(isOpenAiQuotaExhausted(error)).toBe(true)
  expect(
    isOpenAiQuotaExhausted(
      new RetryError({
        message: "Failed after 3 attempts",
        reason: "maxRetriesExceeded",
        errors: [error, error, error],
      }),
    ),
  ).toBe(true)
})

test("transient rate limits do not indicate exhausted credit", () => {
  expect(
    isOpenAiQuotaExhausted(rateLimitError("tokens", "rate_limit_exceeded")),
  ).toBe(false)
})
