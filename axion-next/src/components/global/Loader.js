"use client";

import { useEffect, useState } from "react";

export default function Loader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.body.classList.add("is-loading");

    const timer = setTimeout(
      () => {
        setHidden(true);
        document.body.classList.remove("is-loading");
      },
      reduceMotion ? 0 : 2200,
    );

    return () => {
      clearTimeout(timer);
      document.body.classList.remove("is-loading");
    };
  }, []);

  return (
    <div className={`loader${hidden ? " hide" : ""}`} id="loader" aria-hidden="true">
      <div className="loader-content">
        <div className="loader-ring" />
        <h1>AXION</h1>
        <p>INITIALIZING INTELLIGENCE SYSTEM</p>
      </div>
    </div>
  );
}
