import { NextResponse } from "next/server";
import { CAREERS } from "@/data/careers";
import { respond } from "@/lib/aiEngine";
import { buildSystemPrompt } from "@/lib/mentor/grounding";
import { generate, isConfigured, isFlagged, ProviderError } from "@/lib/mentor/provider";
import { allow } from "@/lib/mentor/rateLimit";
import { DISTRESS_REPLY, looksLikeDistress } from "@/lib/mentor/safety";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY = 8000;
const MAX_MESSAGE = 800;
const MAX_HISTORY = 6;

const json = (body, status = 200) => NextResponse.json(body, { status });

function clientKey(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return (forwarded ? forwarded.split(",")[0].trim() : "") || "local";
}

function parse(raw) {
  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return { error: "Request body must be valid JSON." };
  }
  const message = typeof body?.message === "string" ? body.message.trim() : "";
  if (!message) return { error: "Please enter a question." };
  if (message.length > MAX_MESSAGE) return { error: `Please keep your question under ${MAX_MESSAGE} characters.` };

  const history = [];
  if (body.history !== undefined) {
    if (!Array.isArray(body.history) || body.history.length > MAX_HISTORY) return { error: "Invalid history." };
    for (const turn of body.history) {
      const okRole = turn?.role === "user" || turn?.role === "assistant";
      if (!okRole || typeof turn.content !== "string" || turn.content.length > MAX_MESSAGE * 2) {
        return { error: "Invalid history." };
      }
      history.push({ role: turn.role, content: turn.content });
    }
  }

  let careerId;
  if (body.careerId !== undefined) {
    if (!CAREERS.some((c) => c.id === body.careerId)) return { error: "Unknown career." };
    careerId = body.careerId;
  }
  return { message, history, careerId };
}

export async function POST(request) {
  const raw = await request.text();
  if (raw.length > MAX_BODY) return json({ error: "Request too large." }, 413);

  const parsed = parse(raw);
  if (parsed.error) return json({ error: parsed.error }, 400);

  if (!allow(clientKey(request))) {
    return json({ error: "You're asking quickly. Please wait a minute and try again." }, 429);
  }

  const { message, history, careerId } = parsed;

  // Safety first: caring, local-resource answer, no AI call, works with or without a provider.
  if (looksLikeDistress(message)) {
    return json({ mode: isConfigured() ? "live" : "demo", safety: true, reply: DISTRESS_REPLY });
  }

  // No key configured: honest demo mode (pre-written answers).
  if (!isConfigured()) {
    return json({ mode: "demo", reply: respond(message) });
  }

  if (await isFlagged(message)) {
    return json({
      mode: "live",
      reply:
        "I can't help with that message. If you're going through something difficult, please talk to a trusted adult, teacher or a local support service. I'm happy to help with careers and learning whenever you're ready.",
    });
  }

  try {
    const reply = await generate({ system: buildSystemPrompt(careerId), history, message });
    return json({ mode: "live", reply });
  } catch (error) {
    const kind = error instanceof ProviderError ? error.kind : "unavailable";
    console.error("[mentor] provider error:", kind, error?.status ?? "");
    if (kind === "rate_limit") return json({ error: "The mentor is busy right now. Please try again shortly." }, 503);
    if (kind === "timeout") return json({ error: "The mentor took too long to answer. Please try again." }, 504);
    return json({ error: "The mentor is unavailable right now." }, 502);
  }
}
