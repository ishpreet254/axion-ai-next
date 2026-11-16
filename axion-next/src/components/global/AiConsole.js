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

  function execute() {
    const question = prompt.trim();
    if (!question) {
      setOutput("Please enter a question for AXION.");
      inputRef.current?.focus();
      return;
    }

    stopTimers();
    setOutput("Analyzing...");

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    thinkRef.current = setTimeout(
      () => {
        const answer = respond(question);
        if (reduceMotion) {
          setOutput(answer);
          return;
        }
        let i = 0;
        typerRef.current = setInterval(() => {
          i += 1;
          setOutput(answer.slice(0, i));
          if (i >= answer.length) clearInterval(typerRef.current);
        }, 18);
      },
      reduceMotion ? 0 : 600,
    );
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
          <p className="console-note">Demo mode: replies are pre-written, not live AI.</p>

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
