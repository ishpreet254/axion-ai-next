"use client";

import { useMemo } from "react";
import Link from "next/link";
import { QUESTIONS } from "@/data/assessment";
import { analyse, countAnswered, MIN_ANSWERS } from "@/lib/scoring";
import SourceList from "./SourceList";

function Bar({ label, score, avg, n, total }) {
  return (
    <li className="axa-bar">
      <div className="axa-bar-head">
        <span>{label}</span>
        <span className="axa-muted">
          {score == null ? "Not enough answers" : `${avg.toFixed(1)} / 5 · ${n} of ${total} answered`}
        </span>
      </div>
      <div className="axa-bar-track" aria-hidden="true">
        <span style={{ width: `${score == null ? 0 : Math.round(score * 100)}%` }} />
      </div>
    </li>
  );
}

export default function Results({ answers, onRetake, headingRef }) {
  const answered = countAnswered(answers);
  const result = useMemo(() => analyse(answers), [answers]);

  // If almost every answer is the same, the ranking carries little information.
  const dimScores = result.dims.map((d) => d.score).filter((s) => s != null);
  const flat = dimScores.length > 1 && Math.max(...dimScores) - Math.min(...dimScores) < 0.15;

  if (answered < MIN_ANSWERS) {
    return (
      <section className="axa-card" aria-labelledby="axa-title">
        <h1 id="axa-title" tabIndex={-1} ref={headingRef}>
          NOT ENOUGH INFORMATION YET
        </h1>
        <p>
          You answered {answered} of {QUESTIONS.length} statements and chose &ldquo;Not sure&rdquo; for the
          rest. We need at least {MIN_ANSWERS} answers to give a shortlist we can explain. Rather than
          guess, AXION stops here. Try again whenever you are ready.
        </p>
        <div className="axa-nav">
          <button type="button" className="primary-btn axa-btn" onClick={onRetake}>
            TRY AGAIN
          </button>
        </div>
      </section>
    );
  }

  return (
    <div className="axa-results">
      <section className="axa-card" aria-labelledby="axa-title">
        <p className="axa-eyebrow">✦ YOUR SNAPSHOT</p>
        <h1 id="axa-title" tabIndex={-1} ref={headingRef}>
          WHERE YOU MIGHT EXPLORE
        </h1>
        <p className="axa-notice">
          Based only on what <strong>you reported about yourself</strong>. This is a starting point, not a
          diagnosis, an ability test, or a prediction. Nothing here says what you can or cannot do.
        </p>
        {flat && (
          <p className="axa-notice">
            Your answers were very similar across the board, so the differences between careers below
            are small. Retaking and using the full range of the scale will give a more useful result.
          </p>
        )}
      </section>

      <section className="axa-card" aria-labelledby="axa-strengths">
        <h2 id="axa-strengths">How you like to work</h2>
        <ul className="axa-bars">
          {[...result.dims]
            .sort((a, b) => (b.score ?? -1) - (a.score ?? -1))
            .map((d) => (
              <Bar key={d.key} label={d.label} score={d.score} avg={d.avg} n={d.n} total={d.total} />
            ))}
        </ul>
        <h2 className="axa-h2-gap">Topics that interest you</h2>
        <ul className="axa-bars">
          {[...result.interests]
            .sort((a, b) => (b.score ?? -1) - (a.score ?? -1))
            .map((i) => (
              <Bar key={i.key} label={i.label} score={i.score} avg={i.avg} n={i.n} total={i.total} />
            ))}
        </ul>
      </section>

      <section aria-labelledby="axa-shortlist">
        <h2 id="axa-shortlist" className="axa-section-title">
          Careers worth exploring
        </h2>
        <p className="axa-muted axa-center">
          A ranked shortlist, not a single answer. &ldquo;Alignment&rdquo; compares your answers with each career
          profile. It is not a chance of success.
        </p>

        <ol className="axa-cards">
          {result.shortlist.map(({ career, band, reasons, gaps, missing }, i) => (
            <li key={career.id} className="axa-card axa-career">
              <div className="axa-career-head">
                <span className="axa-rank">{i + 1}</span>
                <div>
                  <h3>{career.title}</h3>
                  <span className="axa-muted">{career.family}</span>
                </div>
                <span className="axa-chip">{band}</span>
              </div>
              <p>{career.summary}</p>

              {reasons.length > 0 && (
                <>
                  <h4>Why it may fit</h4>
                  <ul>
                    {reasons.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </>
              )}

              <h4>Skills to explore</h4>
              <ul className="axa-tags">
                {career.skills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              {gaps.length > 0 && (
                <p className="axa-muted">
                  You rated yourself lower on: {gaps.join(", ").toLowerCase()}. These matter for this career
                  and can be developed with practice.
                </p>
              )}

              <h4>Try this before deciding</h4>
              <p>{career.experiment}</p>

              <h4>What AXION doesn&rsquo;t know yet</h4>
              <ul>
                {career.unknowns.map((u) => (
                  <li key={u}>{u}</li>
                ))}
                {missing.length > 0 && (
                  <li>You gave too few answers about: {missing.join(", ").toLowerCase()}.</li>
                )}
              </ul>

              <SourceList careerId={career.id} />

              <Link href={`/plan/${career.id}`} className="secondary-btn axa-btn">
                BUILD A LEARNING PLAN
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="axa-card" aria-labelledby="axa-how">
        <h2 id="axa-how">How this works</h2>
        <ul>
          <li>Each answer from 1 (strongly disagree) to 5 (strongly agree) is averaged within its area. &ldquo;Not sure&rdquo; answers are skipped, not counted as low.</li>
          <li>Each career lists how much each work-style area matters for it. Your alignment is 70% your weighted work-style scores plus 30% your matching interests.</li>
          <li>Careers are ranked by that number, but only a band is shown, because the number is a ranking aid and not a probability.</li>
          <li>The career list is a small starter set and has not yet been reviewed by educators or checked against labour-market sources. It makes no salary or job-demand claims.</li>
          <li>Short quizzes have limits. Talk through your results with a teacher, counsellor or someone working in a field you like before making decisions.</li>
        </ul>
        <div className="axa-nav">
          <Link href="/" className="secondary-btn axa-btn">
            BACK HOME
          </Link>
          <button type="button" className="primary-btn axa-btn" onClick={onRetake}>
            RETAKE
          </button>
        </div>
      </section>
    </div>
  );
}
