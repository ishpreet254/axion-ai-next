"use client";

import { useAiConsole } from "@/components/global/AiConsole";

// Tiny client island so the section components can stay server components.
export default function OpenConsoleButton({ className, children }) {
  const { openConsole } = useAiConsole();
  return (
    <button type="button" className={className} onClick={openConsole}>
      {children}
    </button>
  );
}
