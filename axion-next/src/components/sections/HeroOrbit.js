"use client";

import { useEffect, useRef } from "react";

// The hero centrepiece: a decorative orbit of career families around an AXION core.
// It is purely visual (aria-hidden) and does not represent live processing.
const ORBITS = [
  { id: "orbit-a", rot: -24, rx: 250, ry: 92 },
  { id: "orbit-b", rot: 38, rx: 232, ry: 112 },
  { id: "orbit-c", rot: -72, rx: 205, ry: 84 },
];

const NODES = [
  { orbit: "orbit-a", label: "AI", dur: 54, offset: 0, color: "var(--cyan)" },
  { orbit: "orbit-a", label: "SECURITY", dur: 54, offset: -27, color: "var(--gold)" },
  { orbit: "orbit-b", label: "DATA", dur: 66, offset: -8, color: "var(--cyan)" },
  { orbit: "orbit-b", label: "DESIGN", dur: 66, offset: -41, color: "var(--gold)" },
  { orbit: "orbit-c", label: "ROBOTICS", dur: 46, offset: -4, color: "var(--cyan)" },
  { orbit: "orbit-c", label: "RESEARCH", dur: 46, offset: -27, color: "var(--gold)" },
];

const orbitPath = (rx, ry) =>
  `M${300 + rx},300 A${rx},${ry} 0 1,1 ${300 - rx},300 A${rx},${ry} 0 1,1 ${300 + rx},300 Z`;

export default function HeroOrbit() {
  const wrapRef = useRef(null);
  const svgRef = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      svgRef.current?.pauseAnimations?.();
      return undefined;
    }
    if (!window.matchMedia("(pointer: fine)").matches) return undefined;

    let frame = 0;
    function onMove(event) {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = event.clientX / window.innerWidth - 0.5;
        const y = event.clientY / window.innerHeight - 0.5;
        wrapRef.current?.style.setProperty("--ry", `${(x * 10).toFixed(2)}deg`);
        wrapRef.current?.style.setProperty("--rx", `${(-y * 10).toFixed(2)}deg`);
      });
    }
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div className="orbit-wrap reveal" style={{ "--d": "0.4s" }} ref={wrapRef} aria-hidden="true">
      <svg ref={svgRef} className="orbit" viewBox="0 0 600 600" role="presentation" focusable="false">
        <defs>
          <radialGradient id="coreGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="35%" stopColor="#7df4ff" />
            <stop offset="75%" stopColor="#00a9c4" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#00313b" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="haloGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00eaff" stopOpacity="0.38" />
            <stop offset="60%" stopColor="#0077ff" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#0077ff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="goldLine" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d4af37" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#d4af37" stopOpacity="0.1" />
          </linearGradient>
          <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>

        {/* halo */}
        <circle cx="300" cy="300" r="290" fill="url(#haloGrad)" />

        {/* instrument crosshair */}
        <g stroke="#ffffff" strokeOpacity="0.1" strokeWidth="1">
          <line x1="20" y1="300" x2="580" y2="300" />
          <line x1="300" y1="20" x2="300" y2="580" />
        </g>

        {/* tick ring + gold ring + inner dashed ring */}
        <circle className="ring-spin slow" cx="300" cy="300" r="286" fill="none" stroke="#d9e1ea" strokeOpacity="0.4" strokeWidth="3" strokeDasharray="1 13" strokeLinecap="round" />
        <circle cx="300" cy="300" r="262" fill="none" stroke="url(#goldLine)" strokeWidth="1" />
        <circle className="ring-spin rev" cx="300" cy="300" r="186" fill="none" stroke="#00eaff" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="2 8" />

        {/* orbits */}
        {ORBITS.map((o) => (
          <g key={o.id} transform={`rotate(${o.rot} 300 300)`}>
            <ellipse cx="300" cy="300" rx={o.rx} ry={o.ry} fill="none" stroke="#00eaff" strokeOpacity="0.3" strokeWidth="1" />
          </g>
        ))}

        {/* nodes travelling along the orbits */}
        {NODES.map((n) => {
          const o = ORBITS.find((x) => x.id === n.orbit);
          return (
            <g key={n.label} transform={`rotate(${o.rot} 300 300)`}>
              <g>
                <animateMotion
                  dur={`${n.dur}s`}
                  begin={`${n.offset}s`}
                  repeatCount="indefinite"
                  path={orbitPath(o.rx, o.ry)}
                />
                <circle r="11" fill={n.color} fillOpacity="0.14" />
                <circle r="4.5" fill={n.color} />
                <g transform={`rotate(${-o.rot})`}>
                  <text x="14" y="4" className="orbit-label">
                    {n.label}
                  </text>
                </g>
              </g>
            </g>
          );
        })}

        {/* core */}
        <circle cx="300" cy="300" r="62" fill="#00eaff" opacity="0.35" filter="url(#softGlow)" className="core-pulse" />
        <circle cx="300" cy="300" r="52" fill="url(#coreGrad)" className="core-pulse" />
        <circle cx="300" cy="300" r="72" fill="none" stroke="#00eaff" strokeOpacity="0.45" strokeWidth="1" />
        <path
          d="M300 262 C303 289 311 297 338 300 C311 303 303 311 300 338 C297 311 289 303 262 300 C289 297 297 289 300 262 Z"
          fill="#ffffff"
        />
      </svg>
    </div>
  );
}
