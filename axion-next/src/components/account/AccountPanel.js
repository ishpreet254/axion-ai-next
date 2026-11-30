"use client";

import { useState } from "react";
import Link from "next/link";
import { accountsEnabled, getSupabase } from "@/lib/supabase/browser";
import { useSession } from "@/lib/useSession";

const PLAN_KEY = "axion.plan.v1";

export default function AccountPanel() {
  const session = useSession();
  const [email, setEmail] = useState("");
  const [adult, setAdult] = useState(false);
  const [stage, setStage] = useState("email"); // email | code
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const supabase = getSupabase();

  if (!accountsEnabled()) {
    return (
      <section className="axa-card">
        <h1>ACCOUNT</h1>
        <p>
          Accounts are not switched on for this site yet. Everything still works: your learning plans are saved
          on this device only, and nothing is sent anywhere.
        </p>
        <p className="axa-muted">
          Site owner: add your Supabase keys to <code>.env.local</code> to turn accounts on (see the README).
        </p>
      </section>
    );
  }

  if (session === undefined) {
    return (
      <section className="axa-card">
        <h1>ACCOUNT</h1>
        <p className="axa-muted">Checking your sign-in…</p>
      </section>
    );
  }

  async function sendCode(event) {
    event.preventDefault();
    if (!adult) return setMessage("Please confirm you are 18 or older.");
    setBusy(true);
    setMessage("");
    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: { shouldCreateUser: true, emailRedirectTo: `${window.location.origin}/account` },
    });
    setBusy(false);
    if (error) return setMessage("We couldn't send the email. Check the address and try again in a moment.");
    setStage("code");
    setMessage("We emailed you a sign-in link and a 6-digit code. Use either one.");
  }

  async function verify(event) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    const { error } = await supabase.auth.verifyOtp({ email: email.trim(), token: code.trim(), type: "email" });
    setBusy(false);
    if (error) setMessage("That code didn't work. Check it and try again, or request a new one.");
  }

  async function signOut() {
    await supabase.auth.signOut();
    setStage("email");
    setCode("");
    setMessage("");
  }

  async function downloadData() {
    const local = (() => {
      try {
        return JSON.parse(localStorage.getItem(PLAN_KEY) || "{}");
      } catch {
        return {};
      }
    })();
    const { data } = await supabase.from("plans").select("career_id,data,updated_at");
    const blob = new Blob(
      [JSON.stringify({ exportedAt: new Date().toISOString(), email: session.user.email, onThisDevice: local, savedToAccount: data ?? [] }, null, 2)],
      { type: "application/json" },
    );
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "axion-my-data.json";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  async function deleteAccount() {
    if (!window.confirm("Delete your account and all saved plans? This cannot be undone.")) return;
    setBusy(true);
    setMessage("");
    try {
      const res = await fetch("/api/account/delete", {
        method: "POST",
        headers: { Authorization: `Bearer ${session.access_token}` },
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setMessage(data?.error ?? "We couldn't delete your account. Please try again.");
        setBusy(false);
        return;
      }
      try {
        localStorage.removeItem(PLAN_KEY);
      } catch {
        /* ignore */
      }
      await supabase.auth.signOut();
      setMessage("Your account and saved plans have been deleted.");
    } catch {
      setMessage("We couldn't reach the server. Please try again.");
    }
    setBusy(false);
  }

  if (session) {
    return (
      <section className="axa-card">
        <p className="axa-eyebrow">✦ SIGNED IN</p>
        <h1>ACCOUNT</h1>
        <p>
          Signed in as <strong>{session.user.email}</strong>. Your learning plans now sync across your devices.
        </p>
        <div className="axa-nav axa-wrap">
          <button type="button" className="secondary-btn axa-btn" onClick={downloadData}>
            DOWNLOAD MY DATA
          </button>
          <button type="button" className="secondary-btn axa-btn" onClick={signOut}>
            SIGN OUT
          </button>
          <button type="button" className="secondary-btn axa-btn axa-danger" onClick={deleteAccount} disabled={busy}>
            DELETE ACCOUNT &amp; DATA
          </button>
        </div>
        {message && <p className="axa-notice" role="status">{message}</p>}
      </section>
    );
  }

  return (
    <section className="axa-card">
      <p className="axa-eyebrow">✦ OPTIONAL</p>
      <h1>ACCOUNT</h1>
      <p>
        An account is optional. It only saves your learning plans so you can continue on any device. We store your
        email and your plan progress, nothing else. No password: we email you a one-time sign-in code.
      </p>
      <p className="axa-notice">
        Accounts are for people <strong>18 and over</strong> for now. Under 18? You can still take the assessment and
        use learning plans without an account.
      </p>

      {stage === "email" ? (
        <form onSubmit={sendCode} className="axa-form">
          <label>
            <span>Email address</span>
            <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label className="axa-check">
            <input type="checkbox" checked={adult} onChange={(e) => setAdult(e.target.checked)} />
            <span>I am 18 or older.</span>
          </label>
          <p className="axa-muted">
            By continuing you agree to how your data is handled in the <Link href="/privacy">privacy notice</Link>.
          </p>
          <button type="submit" className="primary-btn axa-btn" disabled={busy || !email}>
            {busy ? "SENDING…" : "EMAIL ME A CODE"}
          </button>
        </form>
      ) : (
        <form onSubmit={verify} className="axa-form">
          <label>
            <span>6-digit code sent to {email}</span>
            <input inputMode="numeric" autoComplete="one-time-code" required value={code} onChange={(e) => setCode(e.target.value)} />
          </label>
          <div className="axa-nav axa-wrap">
            <button type="button" className="secondary-btn axa-btn" onClick={() => setStage("email")}>
              BACK
            </button>
            <button type="submit" className="primary-btn axa-btn" disabled={busy || code.trim().length < 6}>
              {busy ? "CHECKING…" : "SIGN IN"}
            </button>
          </div>
        </form>
      )}
      {message && <p className="axa-notice" role="status">{message}</p>}
    </section>
  );
}
