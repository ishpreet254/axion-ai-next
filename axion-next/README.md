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

## AI mentor setup

1. Copy `.env.example` to `.env.local` and set `OPENAI_API_KEY` (never commit it, never prefix it with `NEXT_PUBLIC_`).
2. Optionally set `OPENAI_MODEL` (default `gpt-4o-mini`).
3. Restart `npm run dev`. The console note switches from "Demo mode" to "AI-generated" when live replies work.

Provider code lives only in `src/lib/mentor/provider.js`, so switching provider is a one-file change.

## Data checks

`npm run check:data` validates the questions, careers, missions and sources (IDs, weights, required fields, source links) and reports which careers still need a source. Run it after editing anything in `src/data/`.

## Content status

The career list (`src/data/careers.js`) and missions (`src/data/missions.js`) are a **starter draft**. 

Sources live in `src/data/sources.js`. 4 of 12 careers are attached to an official source (US Bureau of Labor Statistics occupation pages, used only for duties and skills, never salary or demand figures); the other 8 show "Source pending" in the app. Rule for adding sources: open the page, confirm the claim, record geography and access date, and never invent a URL.
