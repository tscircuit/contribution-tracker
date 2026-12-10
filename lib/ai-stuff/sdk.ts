import { APICallError, generateObject, RetryError } from "ai"
import { openai } from "@ai-sdk/openai"
import FileSystemCache from "file-system-cache"
import ms from "ms"
import kleur from "kleur"

const cache = FileSystemCache({ basePath: ".cache-ai" })
const DEFAULT_CACHE_EXPIRY = ms("7d")
const defaultModel = openai("gpt-6-luna", { structuredOutputs: true })

export function isOpenAiQuotaExhausted(error: unknown): boolean {
  const cause = RetryError.isInstance(error) ? error.lastError : error
  if (!APICallError.isInstance(cause)) return false

  const data = cause.data as
    | { error?: { type?: string; code?: string } }
    | undefined
  return (
    data?.error?.type === "insufficient_quota" ||
    data?.error?.code === "insufficient_quota" ||
    data?.error?.code === "credit_balance_exhausted"
  )
}

function estimateTokenCount(text: string): number {
  return Math.ceil(text.length / 4)
}

function truncatePrompt(prompt: string, maxTokens: number = 15000): string {
  if (!prompt) return ""
  const estimatedTokens = estimateTokenCount(prompt)
  if (estimatedTokens <= maxTokens) {
    return prompt
  }

  const maxChars = maxTokens * 2
  const truncated = prompt.slice(0, maxChars)
  return truncated + "\n\n[Note: Content truncated due to length limit]"
}

function getAiCacheKey(params: any): string {
  return JSON.stringify({
    model: params.model?.modelId || params.model,
    schema: params.schema?._def || params.schema,
    prompt: params.prompt,
    temperature: params.temperature,
    maxTokens: params.maxTokens,
    seed: params.seed,
    providerOptions: params.providerOptions,
  })
}

async function getAiCacheItem(params: any): Promise<any | null> {
  try {
    const cached = await cache.get(getAiCacheKey(params))
    if (!cached) return null

    const { data, timestamp } = cached as { data: any; timestamp: number }
    if (Date.now() - timestamp > DEFAULT_CACHE_EXPIRY) {
      return null
    }
    return data
  } catch {
    return null
  }
}

async function setCached(params: any, data: any): Promise<void> {
  await cache.set(getAiCacheKey(params), { data, timestamp: Date.now() })
}

export async function generateAiObjectCached(
  options: Partial<Parameters<typeof generateObject>[0]> & {
    prompt: string
    schema?: any
    debug?: string
  },
) {
  const truncatedPrompt = truncatePrompt(options.prompt)

  const optionsWithDefault = {
    providerOptions: options.model
      ? undefined
      : { openai: { reasoningEffort: "none" } },
    ...options,
    prompt: truncatedPrompt,
    model: options.model ?? defaultModel,
  }
  const cached = await getAiCacheItem(optionsWithDefault)
  if (cached) {
    console.log(
      kleur.green("cache hit"),
      " - returning cached response...",
      options.debug ? options.debug : "",
    )
    return cached
  }

  console.log(
    kleur.red("cache miss"),
    " - generating new AI response...",
    options.debug ? options.debug : "",
  )
  const response = await generateObject(optionsWithDefault as any)
  await setCached(optionsWithDefault, response)
  return response
}
