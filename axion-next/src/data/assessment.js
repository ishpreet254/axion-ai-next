// AXION assessment v1 (draft) — self-report questionnaire.
// Every question is a statement rated 1-5, or "Not sure".
// kind "interest"  -> feeds an interest area
// kind "dimension" -> feeds a work-style dimension

export const ASSESSMENT_VERSION = "1.0-draft";

export const SCALE = [
  { value: 1, label: "Strongly disagree" },
  { value: 2, label: "Disagree" },
  { value: 3, label: "Neutral" },
  { value: 4, label: "Agree" },
  { value: 5, label: "Strongly agree" },
];

export const DIMENSIONS = [
  { key: "analytical", label: "Analytical reasoning" },
  { key: "creative", label: "Creative exploration" },
  { key: "building", label: "Practical building" },
  { key: "people", label: "Communication & collaboration" },
  { key: "initiative", label: "Initiative & leadership" },
  { key: "research", label: "Research curiosity" },
];

export const INTERESTS = [
  { key: "tech", label: "Technology & software" },
  { key: "engineering", label: "Engineering & making" },
  { key: "science", label: "Science & health" },
  { key: "business", label: "Business & entrepreneurship" },
  { key: "design", label: "Design & experience" },
  { key: "society", label: "People & society" },
];

export const SECTIONS = {
  interest: "Interests & curiosity",
  dimension: "How you like to work",
};

export const QUESTIONS = [
  // ----- Interests -----
  { id: "i-tech", kind: "interest", key: "tech", text: "I'm curious about how software, apps or AI systems work." },
  { id: "i-eng", kind: "interest", key: "engineering", text: "I enjoy figuring out how machines, electronics or structures are put together." },
  { id: "i-sci", kind: "interest", key: "science", text: "I like learning how nature, the human body or the physical world works." },
  { id: "i-biz", kind: "interest", key: "business", text: "I'm interested in how businesses start, grow and make decisions." },
  { id: "i-des", kind: "interest", key: "design", text: "I notice and care about how things look, feel and are experienced." },
  { id: "i-soc", kind: "interest", key: "society", text: "I want my work to directly help, teach or support other people." },

  // ----- Work style -----
  { id: "a1", kind: "dimension", key: "analytical", text: "I like breaking a hard problem into smaller parts and working through it step by step." },
  { id: "c1", kind: "dimension", key: "creative", text: "I often come up with unusual ideas or different ways of doing things." },
  { id: "b1", kind: "dimension", key: "building", text: "I'd rather build or test something hands-on than only read about it." },
  { id: "p1", kind: "dimension", key: "people", text: "I can explain ideas clearly to other people." },
  { id: "l1", kind: "dimension", key: "initiative", text: "I start things on my own without waiting to be told." },
  { id: "r1", kind: "dimension", key: "research", text: "When I'm curious, I look for evidence and read deeper before deciding." },
  { id: "a2", kind: "dimension", key: "analytical", text: "I enjoy working with numbers, patterns or logic puzzles." },
  { id: "c2", kind: "dimension", key: "creative", text: "I like making something original, such as writing, art, music or design." },
  { id: "b2", kind: "dimension", key: "building", text: "I enjoy fixing, tinkering with or improving things." },
  { id: "p2", kind: "dimension", key: "people", text: "I enjoy working in a team and helping a group reach agreement." },
  { id: "l2", kind: "dimension", key: "initiative", text: "I'm comfortable taking charge of a group or a project." },
  { id: "r2", kind: "dimension", key: "research", text: "I'm happy to spend a long time understanding one topic properly." },
];
