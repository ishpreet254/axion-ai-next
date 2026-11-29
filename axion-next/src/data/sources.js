// Source library (draft). Each record says exactly what it is used to support.
// Rule: only add a source after opening it and confirming the claim. Never invent URLs.
//
// Used ONLY for descriptions of typical duties and skills. Salary, job-demand and
// outlook figures from these pages are deliberately NOT used: they are US-specific
// and change every year.

export const CONTENT_STATUS = "Draft: not yet reviewed by an educator or career professional.";

export const SOURCES = [
  {
    id: "bls-software-developers",
    title: "Software Developers, Quality Assurance Analysts, and Testers",
    publisher: "U.S. Bureau of Labor Statistics, Occupational Outlook Handbook",
    url: "https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm",
    geography: "United States",
    publicationDate: null, // the page is updated on a regular schedule
    accessedAt: "2026-11-29",
    claim: "Describes what software developers do, such as working out user requirements (including security and performance), and problem-solving as an important quality.",
    limitations: "US occupational description. Not specific to India. Pay and outlook figures not used.",
  },
  {
    id: "bls-data-scientists",
    title: "Data Scientists",
    publisher: "U.S. Bureau of Labor Statistics, Occupational Outlook Handbook",
    url: "https://www.bls.gov/ooh/math/data-scientists.htm",
    geography: "United States",
    publicationDate: null,
    accessedAt: "2026-11-29",
    claim: "Describes cleaning raw data, building models and machine-learning algorithms, and problem-solving in data collection and modelling.",
    limitations: "US occupational description. Not specific to India. Pay and outlook figures not used.",
  },
  {
    id: "bls-information-security-analysts",
    title: "Information Security Analysts",
    publisher: "U.S. Bureau of Labor Statistics, Occupational Outlook Handbook",
    url: "https://www.bls.gov/ooh/computer-and-information-technology/information-security-analysts.htm",
    geography: "United States",
    publicationDate: null,
    accessedAt: "2026-11-29",
    claim: "Describes planning and carrying out security measures, simulating attacks to find vulnerabilities (penetration testing), and responding to security alerts.",
    limitations: "US occupational description. Not specific to India. Pay and outlook figures not used.",
  },
];

// match: "direct" = the source covers this role; "closest" = nearest official occupation, not an exact match.
export const CAREER_SOURCES = {
  "software-developer": [{ sourceId: "bls-software-developers", match: "direct" }],
  "data-analyst": [{ sourceId: "bls-data-scientists", match: "closest" }],
  "ml-engineer": [{ sourceId: "bls-data-scientists", match: "closest" }],
  "security-analyst": [{ sourceId: "bls-information-security-analysts", match: "direct" }],
};
