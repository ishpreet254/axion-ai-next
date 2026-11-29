// Data integrity check for the assessment, careers, missions and sources.
// Run: npm run check:data   (exits 1 if there are errors; sourcing gaps are warnings)
import { readFile } from "node:fs/promises";

// The data files are self-contained ES modules, so load them through a data: URL.
async function load(rel) {
  const src = await readFile(new URL(`../src/data/${rel}`, import.meta.url), "utf8");
  return import(`data:text/javascript;base64,${Buffer.from(src).toString("base64")}`);
}

const { DIMENSIONS, INTERESTS, QUESTIONS } = await load("assessment.js");
const { CAREERS } = await load("careers.js");
const { MISSIONS } = await load("missions.js");
const { SOURCES, CAREER_SOURCES } = await load("sources.js");

const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const unique = (arr, label) => {
  const seen = new Set();
  for (const x of arr) {
    if (seen.has(x)) err(`Duplicate ${label}: ${x}`);
    seen.add(x);
  }
};

// --- Questions ---
unique(QUESTIONS.map((q) => q.id), "question id");
const dimKeys = new Set(DIMENSIONS.map((d) => d.key));
const intKeys = new Set(INTERESTS.map((i) => i.key));
for (const q of QUESTIONS) {
  const valid = q.kind === "dimension" ? dimKeys : q.kind === "interest" ? intKeys : null;
  if (!valid || !valid.has(q.key)) err(`Question ${q.id}: invalid kind/key (${q.kind}/${q.key})`);
  if (!q.text?.trim()) err(`Question ${q.id}: empty text`);
}
for (const k of dimKeys) if (!QUESTIONS.some((q) => q.kind === "dimension" && q.key === k)) err(`No question measures dimension "${k}"`);
for (const k of intKeys) if (!QUESTIONS.some((q) => q.kind === "interest" && q.key === k)) err(`No question measures interest "${k}"`);

// --- Careers ---
unique(CAREERS.map((c) => c.id), "career id");
for (const c of CAREERS) {
  const at = `Career ${c.id}`;
  for (const f of ["title", "family", "summary", "experiment"]) if (!c[f]?.trim()) err(`${at}: missing ${f}`);
  const weights = Object.entries(c.dims ?? {});
  if (weights.length === 0) err(`${at}: no dimension weights`);
  for (const [k, w] of weights) {
    if (!dimKeys.has(k)) err(`${at}: unknown dimension "${k}"`);
    if (typeof w !== "number" || w < 0 || w > 1) err(`${at}: weight for "${k}" must be 0-1`);
  }
  if (!weights.some(([, w]) => w >= 0.5)) err(`${at}: no dimension weighted 0.5 or more`);
  if (!c.interests?.length) err(`${at}: no interests`);
  for (const k of c.interests ?? []) if (!intKeys.has(k)) err(`${at}: unknown interest "${k}"`);
  if ((c.skills?.length ?? 0) < 3) err(`${at}: needs at least 3 skills`);
  if (!c.unknowns?.length) err(`${at}: needs at least one "doesn't know yet" item`);

  const m = MISSIONS[c.id];
  if (!m) err(`${at}: no mission`);
  else {
    if (!m.title || !m.objective) err(`${at}: mission needs title and objective`);
    if ((m.deliverables?.length ?? 0) < 2) err(`${at}: mission needs at least 2 deliverables`);
    if ((m.rubric?.length ?? 0) < 2) err(`${at}: mission needs at least 2 rubric lines`);
  }
}
for (const id of Object.keys(MISSIONS)) if (!CAREERS.some((c) => c.id === id)) err(`Mission "${id}" has no matching career`);

// --- Sources ---
unique(SOURCES.map((s) => s.id), "source id");
for (const s of SOURCES) {
  const at = `Source ${s.id}`;
  for (const f of ["title", "publisher", "geography", "claim", "limitations"]) if (!s[f]?.trim()) err(`${at}: missing ${f}`);
  if (!/^https:\/\//.test(s.url ?? "")) err(`${at}: url must start with https://`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s.accessedAt ?? "")) err(`${at}: accessedAt must be YYYY-MM-DD`);
}
const sourceIds = new Set(SOURCES.map((s) => s.id));
for (const [careerId, links] of Object.entries(CAREER_SOURCES)) {
  if (!CAREERS.some((c) => c.id === careerId)) err(`CAREER_SOURCES: unknown career "${careerId}"`);
  for (const l of links) {
    if (!sourceIds.has(l.sourceId)) err(`CAREER_SOURCES ${careerId}: unknown source "${l.sourceId}"`);
    if (!["direct", "closest"].includes(l.match)) err(`CAREER_SOURCES ${careerId}: match must be "direct" or "closest"`);
  }
}

// --- Coverage (warnings, not failures) ---
const pending = CAREERS.filter((c) => !(CAREER_SOURCES[c.id]?.length > 0));
if (pending.length) warnings.push(`Sources pending for ${pending.length}/${CAREERS.length} careers: ${pending.map((c) => c.id).join(", ")}`);
const unused = SOURCES.filter((s) => !Object.values(CAREER_SOURCES).some((l) => l.some((x) => x.sourceId === s.id)));
for (const s of unused) warnings.push(`Source "${s.id}" is not attached to any career`);

console.log(`Questions: ${QUESTIONS.length} | Careers: ${CAREERS.length} | Missions: ${Object.keys(MISSIONS).length} | Sources: ${SOURCES.length}`);
console.log(`Careers with a source: ${CAREERS.length - pending.length}/${CAREERS.length}`);
for (const w of warnings) console.log(`WARN  ${w}`);
for (const e of errors) console.log(`ERROR ${e}`);
if (errors.length) {
  console.log(`\n${errors.length} error(s).`);
  process.exit(1);
}
console.log("\nData check passed.");
