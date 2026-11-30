# AXION AI — Career Intelligence

Cinematic luxury landing page for an AI career-guidance platform, rebuilt from the
original HTML/CSS/JS version as a Next.js app.

## Stack

- **Next.js 16** (App Router), plain JavaScript — no TypeScript.
- **No Tailwind** — plain CSS with custom properties (design tokens).
- **React 19**. No animation libraries: all motion is CSS (respects `prefers-reduced-motion`).
- Server-side AI mentor route (`/api/mentor`). Without an API key it runs in clearly labelled demo mode.
- No database or accounts yet. Learning-plan progress is saved only in the visitor's browser (localStorage).

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
npm run lint
```

## Structure

```
public/
  favicon.svg
src/
  app/
    layout.js          # fonts, metadata, Loader + AiConsoleProvider
    page.js            # assembles sections
    globals.css        # reset + all component styles (imports tokens.css)
  styles/
    tokens.css         # colors, glass/glow, font tokens
  lib/
    aiEngine.js        # respond(question) — swap for a real API call
  components/
    global/
      Loader.js        # cinematic preloader
      Nav.js           # fixed navbar + mobile menu
      Footer.js
      AiConsole.js     # provider + modal console (useAiConsole)
      OpenConsoleButton.js  # client island that opens the console
    sections/
      Hero.js  Features.js  Assessment.js  CareerUniverse.js
      Mentor.js  Roadmap.js  CTA.js
```

## Notes

- Any button that opens the AI console is `<OpenConsoleButton className="…">`.
  Sections stay server components; only the button is a client component.
- Design tokens live in `src/styles/tokens.css` — edit colors/fonts there.
- **Wiring a real AI:** replace `respond()` in `src/lib/aiEngine.js` with a `fetch` to a
  Next.js route handler (`src/app/api/chat/route.js`) that calls your LLM provider
  server-side. Never put API keys in client code.
- Fonts (Cinzel, Inter) load from Google Fonts via `<link>` tags in `layout.js`.

## Features

- **Assessment** (`/assessment`): 18 self-report statements, transparent scoring, an explainable shortlist of 5 from 12 starter careers.
- **Learning plan** (`/plan/[careerId]`): self-rate the career's skills (1–5 rubric), see skill gaps, a rough effort estimate, milestones, a practical mission with a rubric, progress checkboxes and notes (saved on this device only).
- **AI mentor** (`/api/mentor`): server-side only. Grounded in the career catalogue, with rules against inventing salaries/admissions/market facts, input limits, rate limiting (8/min per client, in-memory), a 20 s timeout, optional moderation, and friendly error handling.

## AI mentor setup (free option)

The mentor talks to any provider that supports the OpenAI-style chat API, so you can use a free tier.

1. Create a free API key with a provider such as **Groq** (console.groq.com). Check the provider's own page for its current free limits and terms, because free tiers change.
2. Copy `.env.example` to `.env.local` and fill in `AI_API_KEY`, `AI_BASE_URL` and `AI_MODEL` (the example is pre-filled for Groq).
3. Restart `npm run dev`. The console note changes from "Demo mode" to "AI-generated" once live replies work.

Notes
- Never commit `.env.local` and never prefix the key with `NEXT_PUBLIC_`.
- Free tiers of some providers may use your prompts to improve their products. AXION sends only the learner's question (no name, email or plan data), and tells learners not to share personal details. Read your provider's terms before launch.
- Distress phrases (self-harm and similar) never reach the AI: the server replies with a caring message and India's Tele-MANAS helpline (14416 / 1-800-891-4416) and 112.
- Provider code lives only in `src/lib/mentor/provider.js`.

## Accounts setup (optional, free tier)

The app works without accounts (plans are saved on the device). To turn accounts on:

1. Create a free project at supabase.com.
2. In the SQL editor, run `supabase/schema.sql` (creates the `plans` table with row-level security: each user can only touch their own rows).
3. In Authentication, keep **Email** sign-in on. Supabase's built-in email sender has very low limits, so for real use add your own SMTP provider in the project settings.
4. Add to `.env.local`: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` (public by design) and `SUPABASE_SERVICE_ROLE_KEY` (secret, server only, used for "delete my account").
5. Restart. The `/account` page now offers email-code sign-in, data download and account deletion.

Before launch, check with two test accounts that neither can see the other's plans, and have the privacy notice (`/privacy`, currently a draft) reviewed by a lawyer. Accounts are limited to 18+ by a checkbox, which cannot verify age.

## Data checks

`npm run check:data` validates the questions, careers, missions and sources (IDs, weights, required fields, source links) and reports which careers still need a source. Run it after editing anything in `src/data/`.

## Content status

The career list (`src/data/careers.js`) and missions (`src/data/missions.js`) are a **starter draft**. 

Sources live in `src/data/sources.js`. 8 of 12 careers are attached to an official source (US Bureau of Labor Statistics occupation pages, used only for duties and skills, never salary or demand figures); the other 4 (robotics, product manager, entrepreneur, research scientist) show "Source pending" in the app. All sources are US pages: add India-specific ones before launch. Rule for adding sources: open the page, confirm the claim, record geography and access date, and never invent a URL.
