// The only file that talks to the AI provider (OpenAI chat completions).
// To switch provider later, replace generate() and moderate() here.
// The API key is read from the server environment and never reaches the browser.

const TIMEOUT_MS = 20000;

export function isConfigured() {
  return Boolean(process.env.OPENAI_API_KEY);
}

function baseUrl() {
  return (process.env.OPENAI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
}

async function post(path, body) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await fetch(`${baseUrl()}${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

// Returns true if the message should be blocked. A failure of the check itself
// does not block the learner (it is logged without message content).
export async function isFlagged(text) {
  try {
    const res = await post("/moderations", {
      model: process.env.OPENAI_MODERATION_MODEL || "omni-moderation-latest",
      input: text,
    });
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
  let res;
  try {
    res = await post("/chat/completions", {
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      max_completion_tokens: 500,
      messages: [{ role: "system", content: system }, ...history, { role: "user", content: message }],
    });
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
