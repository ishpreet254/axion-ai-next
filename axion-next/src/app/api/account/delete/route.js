import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { allow } from "@/lib/mentor/rateLimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const json = (body, status = 200) => NextResponse.json(body, { status });

// Deletes the signed-in user's account and all their data (plans cascade-delete in the database).
// The caller proves who they are with their own access token; the service-role key stays on the server.
export async function POST(request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return json({ error: "Accounts are not enabled on this site." }, 501);

  const forwarded = request.headers.get("x-forwarded-for");
  if (!allow(`delete:${(forwarded ? forwarded.split(",")[0].trim() : "") || "local"}`)) {
    return json({ error: "Too many attempts. Please wait a minute." }, 429);
  }

  const header = request.headers.get("authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice(7).trim() : "";
  if (!token) return json({ error: "Please sign in first." }, 401);

  try {
    const admin = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });

    const { data, error } = await admin.auth.getUser(token);
    if (error || !data?.user) return json({ error: "Your session has expired. Please sign in again." }, 401);

    const { error: deleteError } = await admin.auth.admin.deleteUser(data.user.id);
    if (deleteError) throw deleteError;
    return json({ ok: true });
  } catch {
    // Never expose provider details or tokens; log only that it failed.
    console.error("[account] delete failed");
    return json({ error: "We couldn't delete your account. Please try again." }, 502);
  }
}
