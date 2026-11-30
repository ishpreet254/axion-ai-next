"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { HOURS_OPTIONS, RUBRIC, TARGET_LEVEL, buildPlan } from "@/lib/plan";
import SourceList from "@/components/assessment/SourceList";
import { getSupabase } from "@/lib/supabase/browser";
import { useSession } from "@/lib/useSession";

// Progress is saved only in this browser (localStorage). Nothing is sent anywhere.
const STORAGE_KEY = "axion.plan.v1";

function parseSaved(raw, careerId) {
  try {
    const all = JSON.parse(raw || "{}");
    return all && typeof all === "object" ? all[careerId] || null : null;
  } catch {
    return null;
  }
}

function getRaw() {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

function subscribe(callback) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function writeSaved(careerId, value) {
  try {
    const all = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {};
    all[careerId] = value;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {
    /* storage unavailable: the plan still works for this visit */
  }
}

// Reads saved progress once the page is in the browser (undefined during server render).
export default function PlanBuilder({ career, mission }) {
  const raw = useSyncExternalStore(subscribe, getRaw, () => undefined);
  if (raw === undefined) {
    return (
      <main className="axa">
        <section className="axa-card">
          <h1>{career.title}</h1>
          <p className="axa-muted">Loading your plan…</p>
        </section>
      </main>
    );
  }
  return <PlanView key={career.id} career={career} mission={mission} initial={parseSaved(raw, career.id)} />;
}

function PlanView({ career, mission, initial }) {
  const [ratings, setRatings] = useState(initial?.ratings ?? {});
  const [hours, setHours] = useState(HOURS_OPTIONS.includes(initial?.hours) ? initial.hours : 4);
  const [built, setBuilt] = useState(Boolean(initial?.built));
  const [done, setDone] = useState(initial?.done ?? {});
  const [notes, setNotes] = useState(initial?.notes ?? {});

  const session = useSession();
  const userId = session?.user?.id;
  const [pulledFor, setPulledFor] = useState(null); // user id whose cloud copy has been checked

  const print = (v) => JSON.stringify({ ratings: v.ratings, hours: v.hours, built: v.built, done: v.done, notes: v.notes });
  const lastPrint = useRef(print({ ratings, hours, built, done, notes }));
  const updatedAt = useRef(initial?.updatedAt ?? "");

  // Save on this device whenever something really changes.
  useEffect(() => {
    const current = print({ ratings, hours, built, done, notes });
    if (current === lastPrint.current) return;
    lastPrint.current = current;
    updatedAt.current = new Date().toISOString();
    writeSaved(career.id, { ratings, hours, built, done, notes, updatedAt: updatedAt.current });
  }, [career.id, ratings, hours, built, done, notes]);

  // Signed in: first pull a newer cloud copy (if any) ...
  useEffect(() => {
    if (!userId) return undefined;
    let active = true;
    getSupabase()
      .from("plans")
      .select("data,updated_at")
      .eq("career_id", career.id)
      .maybeSingle()
      .then(({ data }) => {
        if (!active) return;
        const remote = data?.data;
        const remoteNewer = remote && typeof remote === "object" && Date.parse(data.updated_at) > Date.parse(updatedAt.current || 0);
        if (remoteNewer) {
          const next = {
            ratings: remote.ratings && typeof remote.ratings === "object" ? remote.ratings : {},
            hours: HOURS_OPTIONS.includes(remote.hours) ? remote.hours : 4,
            built: Boolean(remote.built),
            done: remote.done && typeof remote.done === "object" ? remote.done : {},
            notes: remote.notes && typeof remote.notes === "object" ? remote.notes : {},
          };
          lastPrint.current = print(next);
          updatedAt.current = data.updated_at;
          writeSaved(career.id, { ...next, updatedAt: data.updated_at });
          setRatings(next.ratings);
          setHours(next.hours);
          setBuilt(next.built);
          setDone(next.done);
          setNotes(next.notes);
        }
        setPulledFor(userId);
      });
    return () => {
      active = false;
    };
  }, [userId, career.id]);

  // ... then push changes (debounced). Never pushes before the pull has finished.
  useEffect(() => {
    if (!userId || pulledFor !== userId || !updatedAt.current) return undefined;
    const timer = setTimeout(() => {
      getSupabase()
        .from("plans")
        .upsert({
          user_id: userId,
          career_id: career.id,
          data: { ratings, hours, built, done, notes },
          updated_at: updatedAt.current,
        })
        .then(() => {});
    }, 1200);
    return () => clearTimeout(timer);
  }, [userId, pulledFor, career.id, ratings, hours, built, done, notes]);

  const allRated = career.skills.every((_, i) => ratings[i]);
  const plan = useMemo(
    () => (built ? buildPlan(career, mission, ratings, hours) : null),
    [built, career, mission, ratings, hours],
  );

  const total = plan ? plan.milestones.reduce((n, m) => n + m.activities.length, 0) : 0;
  const completed = plan
    ? plan.milestones.reduce((n, m) => n + m.activities.filter((a) => done[`${m.id}:${a.id}`]).length, 0)
    : 0;

  function reset() {
    if (window.confirm("Reset this plan and your progress? This cannot be undone.")) {
      setRatings({});
      setDone({});
      setNotes({});
      setBuilt(false);
    }
  }

  return (
    <main className="axa">
      <header className="axa-top">
        <Link href="/assessment" className="axa-back">
          ← Assessment
        </Link>
        <span className="axa-version">Learning plan · draft</span>
      </header>

      <section className="axa-card">
        <p className="axa-eyebrow">✦ LEARNING PLAN</p>
        <h1>{career.title}</h1>
        <p>{career.summary}</p>
        <p className="axa-notice">
          This plan is built from <strong>your own ratings</strong>. Time figures are rough estimates, not
          promises, and the plan is a starting point to adjust as you learn.
        </p>
        <div className="axa-career">
          <SourceList careerId={career.id} />
        </div>
      </section>

      {!built && (
        <section className="axa-card" aria-labelledby="axp-rate">
          <h2 id="axp-rate">Rate where you are now</h2>
          <p className="axa-muted">
            Be honest: there are no wrong answers, and you can change these later. Level {TARGET_LEVEL} (
            &ldquo;{RUBRIC[TARGET_LEVEL - 1].label}&rdquo;) is the goal for this first plan.
          </p>

          <div className="axp-skills">
            {career.skills.map((skill, i) => (
              <fieldset key={skill} className="axp-skill">
                <legend>{skill}</legend>
                <div className="axp-levels">
                  {RUBRIC.map((r) => (
                    <label key={r.level} className="axp-level" title={r.desc}>
                      <input
                        type="radio"
                        name={`skill-${i}`}
                        checked={ratings[i] === r.level}
                        onChange={() => setRatings((prev) => ({ ...prev, [i]: r.level }))}
                      />
                      <span>
                        <b>{r.level}</b>
                        {r.label}
                      </span>
                    </label>
                  ))}
                </div>
                {ratings[i] && <p className="axa-muted">{RUBRIC[ratings[i] - 1].desc}</p>}
              </fieldset>
            ))}
          </div>

          <label className="axp-hours">
            <span>Hours per week you can realistically spend</span>
            <select value={hours} onChange={(e) => setHours(Number(e.target.value))}>
              {HOURS_OPTIONS.map((h) => (
                <option key={h} value={h}>
                  {h} hours
                </option>
              ))}
            </select>
          </label>

          <div className="axa-nav">
            <span />
            <button type="button" className="primary-btn axa-btn" disabled={!allRated} onClick={() => setBuilt(true)}>
              BUILD MY PLAN
            </button>
          </div>
        </section>
      )}

      {plan && (
        <>
          <section className="axa-card" aria-labelledby="axp-gap">
            <h2 id="axp-gap">Your skill gaps</h2>
            <ul className="axa-bars">
              {plan.gaps.map((g) => (
                <li key={g.skill} className="axa-bar">
                  <div className="axa-bar-head">
                    <span>{g.skill}</span>
                    <span className="axa-muted">
                      Now {g.current} · Goal {g.target}
                      {g.gap === 0 ? " · already there" : ""}
                    </span>
                  </div>
                  <div className="axa-bar-track axp-track" aria-hidden="true">
                    <span style={{ width: `${(g.current / 5) * 100}%` }} />
                    <i style={{ left: `${(g.target / 5) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
            <p className="axa-muted axp-estimate">
              Rough estimate: {plan.estimate.hours[0]}–{plan.estimate.hours[1]} hours in total, about{" "}
              {plan.estimate.weeks[0]}–{plan.estimate.weeks[1]} weeks at {hours} hours a week. Everyone learns at
              a different pace.
            </p>
          </section>

          <section className="axa-card" aria-labelledby="axp-progress">
            <h2 id="axp-progress">Your progress</h2>
            <div className="axa-progress" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={completed} aria-label="Plan progress">
              <span style={{ width: `${total ? (completed / total) * 100 : 0}%` }} />
            </div>
            <p className="axa-hint">
              {completed} of {total} steps done. Taking a break is fine. Pick it up whenever you are ready.
            </p>
          </section>

          <ol className="axa-cards">
            {plan.milestones.map((m, mi) => (
              <li key={m.id} className="axa-card">
                <div className="axa-career-head">
                  <span className="axa-rank">{mi + 1}</span>
                  <div>
                    <h3>{m.title}</h3>
                    <span className="axa-muted">{m.summary}</span>
                  </div>
                </div>

                <ul className="axp-steps">
                  {m.activities.map((a) => {
                    const key = `${m.id}:${a.id}`;
                    return (
                      <li key={key}>
                        <label>
                          <input
                            type="checkbox"
                            checked={Boolean(done[key])}
                            onChange={() => setDone((prev) => ({ ...prev, [key]: !prev[key] }))}
                          />
                          <span>{a.text}</span>
                        </label>
                      </li>
                    );
                  })}
                </ul>

                {m.rubric?.length > 0 && (
                  <>
                    <h4 className="axp-h4">How to judge your work</h4>
                    <ul className="axp-rubric">
                      {m.rubric.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  </>
                )}

                <label className="axp-notes">
                  <span>Notes (optional, saved only on this device)</span>
                  <textarea
                    rows={3}
                    maxLength={600}
                    value={notes[m.id] ?? ""}
                    onChange={(e) => setNotes((prev) => ({ ...prev, [m.id]: e.target.value }))}
                  />
                </label>
              </li>
            ))}
          </ol>

          <section className="axa-card">
            <p className="axa-muted">
              Learning resources will be added once they have been reviewed. For now, look for beginner-friendly
              material from sources you trust, and note where each one came from. Talk to a teacher or someone
              working in this field before big decisions.
            </p>
            <div className="axa-nav">
              <button type="button" className="secondary-btn axa-btn" onClick={() => setBuilt(false)}>
                EDIT MY RATINGS
              </button>
              <button type="button" className="secondary-btn axa-btn" onClick={reset}>
                RESET PLAN
              </button>
            </div>
          </section>
        </>
      )}
    </main>
  );
}
