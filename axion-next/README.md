# AXION AI — Career Intelligence

Cinematic luxury landing page for an AI career-guidance platform, rebuilt from the
original HTML/CSS/JS version as a Next.js app.

## Stack

- **Next.js 16** (App Router), plain JavaScript — no TypeScript.
- **No Tailwind** — plain CSS with custom properties (design tokens).
- **React 19**. No animation libraries: all motion is CSS (respects `prefers-reduced-motion`).
- No backend yet. The AI console uses keyword-based demo answers.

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
