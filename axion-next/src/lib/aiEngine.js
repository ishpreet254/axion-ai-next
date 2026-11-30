import { DISTRESS_REPLY, looksLikeDistress } from "@/lib/mentor/safety";

// Demo "AI" for the AXION console — keyword-based, pre-written responses.
// Used only as a fallback when the live mentor (/api/mentor) is not configured or unavailable.

const KNOWLEDGE = [
  {
    keys: ["ai", "machine learning", "ml", "artificial"],
    answer:
      "AI Engineer path: Python, linear algebra and statistics, then ML frameworks (PyTorch / TensorFlow), then deploy 2-3 real projects.",
  },
  {
    keys: ["data", "analyst", "scientist"],
    answer:
      "Data Science path: SQL, Python (pandas), statistics, visualization, then modelling. Build a portfolio with real datasets and publish your notebooks.",
  },
  {
    keys: ["robot", "embedded", "hardware"],
    answer:
      "Robotics path: C/C++ and Python, control systems, ROS, sensors and kinematics. Start with Arduino / Raspberry Pi builds, then simulate in Gazebo.",
  },
  {
    keys: ["cyber", "security", "hack"],
    answer:
      "Cyber Security path: networking fundamentals, Linux, security basics, then practise only in labs you are allowed to use.",
  },
  {
    keys: ["research", "phd", "masters", "study"],
    answer:
      "Research path: strong fundamentals, read one paper a week, reproduce results, contribute to a lab or open-source project, then look at the study routes in your region.",
  },
  {
    keys: ["skill", "learn", "roadmap", "start"],
    answer:
      "Roadmap: 01 Discover your interests, 02 Analyze your skill gaps, 03 Build projects, 04 Achieve — apply, intern, iterate. Tell me your field for a specific plan.",
  },
  {
    keys: ["salary", "pay", "money"],
    answer:
      "Compensation varies widely by role, city and experience. Check current listings for your target role and city to get a realistic range.",
  },
  {
    keys: ["hello", "hi", "hey"],
    answer: "Hello. I am AXION. Ask me about careers, skills or a learning roadmap.",
  },
];

const FALLBACK =
  "Tell me more: what do you enjoy, which subjects are you strongest in, and where do you want to be in five years?";

const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function respond(question) {
  if (looksLikeDistress(question)) return DISTRESS_REPLY;
  const text = question.toLowerCase();
  for (const entry of KNOWLEDGE) {
    for (const key of entry.keys) {
      if (new RegExp(`(^|\\W)${escapeRegExp(key)}(\\W|$)`).test(text)) {
        return entry.answer;
      }
    }
  }
  return FALLBACK;
}
