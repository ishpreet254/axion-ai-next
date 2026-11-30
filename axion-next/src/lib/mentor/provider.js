// The only file that talks to the AI provider. It speaks the OpenAI-style
// "chat completions" protocol, which many free and paid providers support
// (Groq, Google Gemini's compatibility endpoint, OpenRouter, OpenAI, ...).
// Switching provider = changing environment variables, no code change.
//
// Environment (server only; never prefix with NEXT_PUBLIC_):
//   AI_API_KEY            required to enable live replies (OPENAI_API_KEY also accepted)
//   AI_BASE_URL           e.g. https://api.groq.com/openai/v1   (default: OpenAI)
//   AI_MODEL              model id from your provider
//   AI_MAX_TOKENS         default 800 (reasoning models need room to "think")
//   AI_REASONING_EFFORT   optional, e.g. "low" (only for providers/models that support it)
//   AI_MODERATION_MODEL   optional; uses the provider's /moderations endpoint if it has one

const TIMEOUT_MS = 25000;

const env = (name, legacy) => process.env[name] || (legacy ? process.env[legacy] : "") || "";
const apiKey = () => env("AI_API_KEY", "OPENAI_API_KEY");
const baseUrl = () => (env("AI_BASE_URL", "OPENAI_BASE_URL") || "https://api.openai.com/v1").replace(/\/$/, "");
const model = () => env("AI_MODEL", "OPENAI_MODEL") || "gpt-4o-mini";

export function isConfigured() {
  return Boolean(apiKey());
}

async function post(path, body) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await fetch(`${baseUrl()}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey()}` },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

// Optional provider-side moderation. Only runs for OpenAI (which has the endpoint) or
// when AI_MODERATION_MODEL is set. A failure of the check itself never blocks the learner.
export async function isFlagged(text) {
  const moderationModel =
    process.env.AI_MODERATION_MODEL ||
    process.env.OPENAI_MODERATION_MODEL ||
    (baseUrl().includes("api.openai.com") ? "omni-moderation-latest" : "");
  if (!moderationModel) return false;
  try {
    const res = await post("/moderations", { model: moderationModel, input: text });
    if (!res.ok) return false;
    const data = await res.json();
    return Boolean(data?.results?.[0]?.flagged);
  } catch {
    console.error("[mentor] moderation check failed");
    return false;
  }
}

export class ProviderError extends Error {
  constructor(kind, status) {
    super(kind);
    this.kind = kind; // "timeout" | "rate_limit" | "auth" | "bad_response" | "unavailable"
    this.status = status;
  }
}

export async function generate({ system, history, message }) {
  const body = {
    model: model(),
    max_completion_tokens: Number(process.env.AI_MAX_TOKENS) || 800,
    messages: [{ role: "system", content: system }, ...history, { role: "user", content: message }],
  };
  if (process.env.AI_REASONING_EFFORT) body.reasoning_effort = process.env.AI_REASONING_EFFORT;

  let res;
  try {
    res = await post("/chat/completions", body);
  } catch (error) {
    throw new ProviderError(error?.name === "AbortError" ? "timeout" : "unavailable");
  }

  if (res.status === 401 || res.status === 403) throw new ProviderError("auth", res.status);
  if (res.status === 429) throw new ProviderError("rate_limit", res.status);
  if (!res.ok) throw new ProviderError("unavailable", res.status);

  let data;
  try {
    data = await res.json();
  } catch {
    throw new ProviderError("bad_response", res.status);
  }
  const reply = data?.choices?.[0]?.message?.content;
  if (typeof reply !== "string" || !reply.trim()) throw new ProviderError("bad_response", res.status);
  return reply.trim();
}
