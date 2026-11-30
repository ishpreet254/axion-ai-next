// Provider-independent safety net. Runs on the server before any AI call, and also in demo mode,
// so a learner in distress always gets a caring, useful answer, even with no AI configured.
// It errs on the side of caution (it can trigger on harmless phrases) and is not a substitute
// for human support. Message text is never logged.

const DISTRESS = [
  /\bsuicid(e|al)\b/i,
  /\bkill (myself|my self)\b/i,
  /\bend (my|this) life\b/i,
  /\bend it all\b/i,
  /\bwant(ed)? to die\b/i,
  /\bdon'?t want to (live|be alive)\b/i,
  /\bbetter off dead\b/i,
  /\bno reason to live\b/i,
  /\bself[- ]?harm\b/i,
  /\b(hurt|harm|cut) (myself|my self)\b/i,
];

export function looksLikeDistress(text) {
  return DISTRESS.some((re) => re.test(text));
}

// Numbers confirmed from the Government of India's Ministry of Health and Family Welfare
// (Tele-MANAS, free and 24x7) and India's national emergency number.
export const DISTRESS_REPLY =
  "I'm really sorry you're feeling this way, and I'm glad you said it. You don't have to handle it alone. " +
  "Please talk to someone you trust right now, such as a parent, family member, teacher or friend. " +
  "In India you can call Tele-MANAS, a free and confidential helpline, any time on 14416 (or 1-800-891-4416). " +
  "If you are in immediate danger, call 112 or go to the nearest hospital. " +
  "Career questions can wait. Your wellbeing matters more.";
