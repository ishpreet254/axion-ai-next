"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { respond } from "@/lib/aiEngine";

const AiConsoleContext = createContext({
  openConsole: () => {},
  closeConsole: () => {},
});

export function useAiConsole() {
  return useContext(AiConsoleContext);
}

// Provides openConsole()/closeConsole() to the whole tree and renders the
// modal itself, so any section can open it via <OpenConsoleButton />.
export function AiConsoleProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [output, setOutput] = useState("System Ready...");
  const [mode, setMode] = useState(null); // null | "live" | "demo"
  const abortRef = useRef(null);

  const inputRef = useRef(null);
  const lastFocusRef = useRef(null);
  const typerRef = useRef(null);
  const thinkRef = useRef(null);

  const stopTimers = useCallback(() => {
    clearInterval(typerRef.current);
    clearTimeout(thinkRef.current);
  }, []);

  const openConsole = useCallback(() => {
    lastFocusRef.current = document.activeElement;
    setOpen(true);
  }, []);

  const closeConsole = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    stopTimers();
    setOpen(false);
    lastFocusRef.current?.focus?.();
  }, [stopTimers]);

  // Scroll lock + autofocus while open
  useEffect(() => {
    if (!open) return undefined;
    document.body.classList.add("modal-open");
    const t = setTimeout(() => inputRef.current?.focus(), 50);
    return () => {
      clearTimeout(t);
      document.body.classList.remove("modal-open");
    };
  }, [open]);

  // Escape closes
  useEffect(() => {
    if (!open) return undefined;
    function onKeyDown(event) {
      if (event.key === "Escape") closeConsole();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, closeConsole]);

  useEffect(() => stopTimers, [stopTimers]);

  async function execute() {
    const question = prompt.trim();
    if (!question) {
      setOutput("Please enter a question for AXION.");
      inputRef.current?.focus();
      return;
    }

    stopTimers();
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    const timeout = setTimeout(() => controller.abort(), 25000);

    setOutput("Analyzing...");
    setMode(null);

    // Ask the server-side mentor. If it is not configured or unavailable,
    // fall back to the pre-written demo answers and say so.
    let answer = null;
    let nextMode = "demo";
    try {
      const res = await fetch("/api/mentor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: question }),
        signal: controller.signal,
      });
      const data = await res.json().catch(() => null);
      if (res.ok && typeof data?.reply === "string") {
        answer = data.reply;
        nextMode = data.mode === "live" ? "live" : "demo";
      } else if (res.status === 400 || res.status === 429) {
        answer = data?.error ?? "Please try again.";
      }
    } catch {
      /* network error or timeout: use the demo fallback below */
    } finally {
      clearTimeout(timeout);
    }

    if (abortRef.current !== controller) return; // closed or superseded
    abortRef.current = null;
    if (answer === null) answer = respond(question);
    setMode(nextMode);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setOutput(answer);
      return;
    }
    const step = Math.max(1, Math.ceil(answer.length / 160));
    let i = 0;
    typerRef.current = setInterval(() => {
      i += step;
      setOutput(answer.slice(0, i));
      if (i >= answer.length) clearInterval(typerRef.current);
    }, 18);
  }

  return (
    <AiConsoleContext.Provider value={{ openConsole, closeConsole }}>
      {children}

      <div
        className={`modal${open ? " open" : ""}`}
        id="demo-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="console-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) closeConsole();
        }}
      >
        <div className="console">
          <button type="button" id="close-modal" aria-label="Close AI console" onClick={closeConsole}>
            ×
          </button>

          <h2 id="console-title">AXION AI CORE</h2>
          <p className="console-note">
            {mode === "live"
              ? "AI-generated. It can make mistakes, so check important facts."
              : mode === "demo"
                ? "Demo mode: this reply is pre-written, not live AI."
                : "AXION can make mistakes. Check important choices with a teacher or counsellor. Please don't share personal details."}
          </p>

          <input
            ref={inputRef}
            type="text"
            id="prompt-input"
            placeholder="Ask AXION..."
            aria-label="Ask AXION a question"
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") execute();
            }}
          />

          <button type="button" id="run-prompt-btn" onClick={execute}>
            EXECUTE
          </button>

          <p id="ai-output" aria-live="polite">
            {output}
          </p>
        </div>
      </div>
    </AiConsoleContext.Provider>
  );
}
