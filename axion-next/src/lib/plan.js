// Builds a learning plan from the learner's self-rated skill levels.
// Everything here is transparent and rule-based. Time figures are rough estimates.

export const RUBRIC = [
  { level: 1, label: "Not yet explored", desc: "I haven't tried this yet." },
  { level: 2, label: "Beginner", desc: "I can explain the basic ideas with help." },
  { level: 3, label: "Developing", desc: "I can complete simple tasks with guidance." },
  { level: 4, label: "Independent", desc: "I can complete typical tasks on my own." },
  { level: 5, label: "Advanced", desc: "I can solve complex tasks and explain the trade-offs." },
];

export const TARGET_LEVEL = 3; // first milestone: "Developing"
export const HOURS_OPTIONS = [2, 4, 6, 8, 10];

const HOURS_PER_LEVEL = [6, 12]; // rough range of study hours to gain one level
const TRY_HOURS = [3, 5];
const MISSION_HOURS = [10, 20];

const labelOf = (level) => RUBRIC.find((r) => r.level === level)?.label ?? "";

export function buildPlan(career, mission, ratings, hoursPerWeek) {
  const gaps = career.skills.map((skill, i) => {
    const current = ratings[i] ?? 1;
    return { skill, current, target: TARGET_LEVEL, gap: Math.max(0, TARGET_LEVEL - current) };
  });

  const totalGap = gaps.reduce((sum, g) => sum + g.gap, 0);
  const minHours = TRY_HOURS[0] + totalGap * HOURS_PER_LEVEL[0] + MISSION_HOURS[0];
  const maxHours = TRY_HOURS[1] + totalGap * HOURS_PER_LEVEL[1] + MISSION_HOURS[1];
  const estimate = {
    hours: [minHours, maxHours],
    weeks: [Math.ceil(minHours / hoursPerWeek), Math.ceil(maxHours / hoursPerWeek)],
  };

  const foundations = gaps.map((g, i) => {
    let text;
    if (g.gap === 0) {
      text = `${g.skill}: you rated this "${labelOf(g.current)}". Use it in your mission and note anything you still need help with.`;
    } else if (g.current <= 1) {
      text = `${g.skill}: start with one beginner explanation, then write three things you learned in your own words.`;
    } else {
      text = `${g.skill}: do two or three small guided exercises, then repeat one without help.`;
    }
    return { id: `s${i}`, text };
  });

  const milestones = [
    {
      id: "m1",
      title: "Try it first",
      summary: "A low-risk experiment to test your interest before investing more time.",
      activities: [{ id: "try", text: career.experiment }],
    },
    {
      id: "m2",
      title: "Build foundations",
      summary: `Work towards "${labelOf(TARGET_LEVEL)}" on each skill, starting where you are now.`,
      activities: foundations,
    },
    {
      id: "m3",
      title: "Make something real",
      summary: mission ? `${mission.title}. ${mission.objective}` : "Apply what you learned in a small project.",
      activities: (mission?.deliverables ?? ["A small project that uses your new skills"]).map((text, i) => ({
        id: `d${i}`,
        text,
      })),
      rubric: mission?.rubric ?? [],
    },
    {
      id: "m4",
      title: "Reflect and reassess",
      summary: "Check what changed, so the next plan is based on evidence.",
      activities: [
        { id: "r0", text: "Re-rate each skill honestly using the 1–5 scale." },
        { id: "r1", text: "Write down what worked, what was difficult, and what you will change next." },
        { id: "r2", text: "Show your work to one person and ask for feedback." },
      ],
    },
  ];

  return { gaps, milestones, estimate };
}
