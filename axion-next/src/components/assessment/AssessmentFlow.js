"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { QUESTIONS, SCALE, SECTIONS, ASSESSMENT_VERSION } from "@/data/assessment";
import { countAnswered } from "@/lib/scoring";
import Results from "./Results";

// Answers live in memory only: nothing is stored or sent anywhere.
// answers[id] = 1-5 (a rating), null ("Not sure"), or missing (unanswered).
export default function AssessmentFlow() {
  const [stage, setStage] = useState("intro"); // intro | questions | results
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});

  const headingRef = useRef(null);
  const firstRender = useRef(true);

  // Move focus to the new heading when the step changes (keyboard / screen-reader friendly)
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0 });
    headingRef.current?.focus();
  }, [stage, index]);

  const question = QUESTIONS[index];
  const answered = countAnswered(answers);
  const isLast = index === QUESTIONS.length - 1;
  const hasAnswer = question && question.id in answers;

  function setAnswer(value) {
    setAnswers((prev) => ({ ...prev, [question.id]: value }));
  }

  function next() {
    if (isLast) setStage("results");
    else setIndex((i) => i + 1);
  }

  function restart() {
    setAnswers({});
    setIndex(0);
    setStage("intro");
  }

  return (
    <main className="axa">
      <header className="axa-top">
        <Link href="/" className="axa-back">
          ← AXION AI
        </Link>
        <span className="axa-version">Assessment v{ASSESSMENT_VERSION}</span>
      </header>

      {stage === "intro" && (
        <section className="axa-card" aria-labelledby="axa-title">
          <p className="axa-eyebrow">✦ EXPLORATION ASSESSMENT</p>
          <h1 id="axa-title" tabIndex={-1} ref={headingRef}>
            KNOW YOUR POTENTIAL
          </h1>
          <p>
            Answer {QUESTIONS.length} short statements about your interests and how you like to
            work. You will get a snapshot of your self-reported strengths and a shortlist of
            careers worth exploring, each with the reasons behind it.
          </p>
          <ul className="axa-list">
            <li>It takes about 3 minutes. Choose &ldquo;Not sure&rdquo; whenever you are unsure.</li>
            <li>No name, email or account is needed, and your answers are not saved or sent anywhere.</li>
            <li>
              This is a starting point for exploring. It is not a diagnosis, a test of ability, or a
              prediction of your future.
            </li>
          </ul>
          <button type="button" className="primary-btn axa-btn" onClick={() => setStage("questions")}>
            BEGIN
          </button>
        </section>
      )}

      {stage === "questions" && (
        <section className="axa-card" aria-labelledby="axa-question">
          <div className="axa-progress-meta">
            <span>{SECTIONS[question.kind]}</span>
            <span>
              Question {index + 1} of {QUESTIONS.length}
            </span>
          </div>
          <div
            className="axa-progress"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={QUESTIONS.length}
            aria-valuenow={index + 1}
            aria-label="Assessment progress"
          >
            <span style={{ width: `${((index + 1) / QUESTIONS.length) * 100}%` }} />
          </div>

          <h2 id="axa-question" tabIndex={-1} ref={headingRef} className="axa-question">
            {question.text}
          </h2>

          <div role="radiogroup" aria-labelledby="axa-question" className="axa-options">
            {SCALE.map((opt) => (
              <label key={opt.value} className="axa-opt">
                <input
                  type="radio"
                  name={question.id}
                  checked={answers[question.id] === opt.value}
                  onChange={() => setAnswer(opt.value)}
                />
                <span>{opt.label}</span>
              </label>
            ))}
            <label className="axa-opt axa-opt-unsure">
              <input
                type="radio"
                name={question.id}
                checked={answers[question.id] === null}
                onChange={() => setAnswer(null)}
              />
              <span>Not sure / not applicable</span>
            </label>
          </div>

          <div className="axa-nav">
            <button
              type="button"
              className="secondary-btn axa-btn"
              onClick={() => (index === 0 ? setStage("intro") : setIndex((i) => i - 1))}
            >
              BACK
            </button>
            <button type="button" className="primary-btn axa-btn" onClick={next} disabled={!hasAnswer}>
              {isLast ? "SEE MY RESULTS" : "NEXT"}
            </button>
          </div>
          <p className="axa-hint">{answered} answered so far</p>
        </section>
      )}

      {stage === "results" && <Results answers={answers} onRetake={restart} headingRef={headingRef} />}
    </main>
  );
}
