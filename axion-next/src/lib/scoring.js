// Transparent scoring for the AXION assessment.
//
// 1. Each answer 1-5 becomes 0-1:  (value - 1) / 4.  "Not sure" is skipped.
// 2. A dimension / interest score is the average of its answered questions.
// 3. Career alignment = 70% weighted average of the learner's work-style scores
//    (weights come from the career record) + 30% average of its interest scores.
//    Anything with no answers is left out rather than guessed.
// The result is a ranking aid for exploration. It is NOT a probability of
// success and must not be shown as a percentage.

import { DIMENSIONS, INTERESTS, QUESTIONS } from "@/data/assessment";
import { CAREERS } from "@/data/careers";

export const MIN_ANSWERS = 9; // of 18 — below this, results would be too thin
export const DIMENSION_WEIGHT = 0.7;
export const INTEREST_WEIGHT = 0.3;

const isAnswer = (v) => typeof v === "number";
const toUnit = (v) => (v - 1) / 4;

export function countAnswered(answers) {
  return QUESTIONS.filter((q) => isAnswer(answers[q.id])).length;
}

function scoreGroup(answers, kind, key) {
  const qs = QUESTIONS.filter((q) => q.kind === kind && q.key === key);
  const vals = qs.map((q) => answers[q.id]).filter(isAnswer);
  if (vals.length === 0) return { score: null, avg: null, n: 0, total: qs.length };
  const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
  return { score: toUnit(avg), avg, n: vals.length, total: qs.length };
}

function weightedFit(weights, scores) {
  let num = 0;
  let den = 0;
  for (const [key, w] of Object.entries(weights)) {
    const s = scores[key]?.score;
    if (s == null) continue;
    num += w * s;
    den += w;
  }
  return den ? num / den : null;
}

export function bandFor(fit) {
  if (fit >= 0.75) return "Strong alignment";
  if (fit >= 0.6) return "Good alignment";
  return "Partial alignment";
}

export function analyse(answers) {
  const dims = {};
  DIMENSIONS.forEach((d) => (dims[d.key] = scoreGroup(answers, "dimension", d.key)));
  const interests = {};
  INTERESTS.forEach((i) => (interests[i.key] = scoreGroup(answers, "interest", i.key)));

  const dimLabel = Object.fromEntries(DIMENSIONS.map((d) => [d.key, d.label]));
  const interestLabel = Object.fromEntries(INTERESTS.map((i) => [i.key, i.label]));

  const ranked = [];
  for (const career of CAREERS) {
    const dimFit = weightedFit(career.dims, dims);
    if (dimFit == null) continue;

    const iScores = career.interests.map((k) => interests[k]?.score).filter((s) => s != null);
    const intFit = iScores.length ? iScores.reduce((a, b) => a + b, 0) / iScores.length : null;
    const fit = intFit == null ? dimFit : DIMENSION_WEIGHT * dimFit + INTEREST_WEIGHT * intFit;

    const reasons = [];
    Object.entries(career.dims)
      .filter(([k, w]) => w >= 0.5 && dims[k].score != null && dims[k].score >= 0.6)
      .sort((a, b) => b[1] * dims[b[0]].score - a[1] * dims[a[0]].score)
      .slice(0, 3)
      .forEach(([k]) =>
        reasons.push(`${dimLabel[k]}: you self-rated ${dims[k].avg.toFixed(1)} / 5 (${dims[k].n} of ${dims[k].total} answers).`),
      );
    career.interests
      .filter((k) => interests[k].score != null && interests[k].score >= 0.6)
      .forEach((k) =>
        reasons.push(`Interest in ${interestLabel[k].toLowerCase()}: you self-rated ${interests[k].avg.toFixed(1)} / 5.`),
      );

    const gaps = Object.entries(career.dims)
      .filter(([k, w]) => w >= 0.6 && dims[k].score != null && dims[k].score < 0.5)
      .map(([k]) => dimLabel[k]);

    const missing = Object.entries(career.dims)
      .filter(([k, w]) => w >= 0.5 && dims[k].score == null)
      .map(([k]) => dimLabel[k]);

    ranked.push({ career, fit, band: bandFor(fit), reasons, gaps, missing });
  }

  ranked.sort((a, b) => b.fit - a.fit || a.career.title.localeCompare(b.career.title));

  return {
    dims: DIMENSIONS.map((d) => ({ ...d, ...dims[d.key] })),
    interests: INTERESTS.map((i) => ({ ...i, ...interests[i.key] })),
    shortlist: ranked.slice(0, 5),
  };
}
