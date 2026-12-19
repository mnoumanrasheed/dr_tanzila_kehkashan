"use client";

import { useEffect, useState } from "react";
import { researchAreas } from "@/data/profile";

/* Six points on the ring, one for each research area. */
const nodes = researchAreas.map((_, i) => {
  const a = (i / researchAreas.length) * Math.PI * 2 - Math.PI / 2;
  return { x: +(300 + Math.cos(a) * 232).toFixed(1), y: +(300 + Math.sin(a) * 232).toFixed(1) };
});

/** The logo's orbit and network, set in slow motion. */
export function HeroArt() {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((i) => (i + 1) % nodes.length), 3200);
    return () => clearInterval(id);
  }, [held]);

  return (
    <div className="art" onMouseLeave={() => setHeld(false)}>
      <div className="art__stage">
        <svg viewBox="0 0 600 600" aria-hidden>
          <circle className="art__ring" cx="300" cy="300" r="232" />
          <circle className="art__ring art__ring--dash" cx="300" cy="300" r="282" />
          <circle className="art__arc art__arc--a" cx="300" cy="300" r="260" pathLength="100" />
          <circle className="art__arc art__arc--b" cx="300" cy="300" r="196" pathLength="100" />
          <path className="art__net" d={`M${nodes.map((n) => `${n.x} ${n.y}`).join("L")}Z`} />
          <line key={active} className="art__spoke" x1="300" y1="300" x2={nodes[active].x} y2={nodes[active].y} pathLength="1" />
          <circle className="art__core" cx="300" cy="300" r="148" />
          {nodes.map((n, i) => (
            <g
              key={i}
              className={`art__node ${active === i ? "is-on" : ""}`}
              onMouseEnter={() => {
                setHeld(true);
                setActive(i);
              }}
            >
              <circle cx={n.x} cy={n.y} r="26" fill="transparent" />
              <circle className="art__halo" cx={n.x} cy={n.y} r="16" />
              <circle className="art__dot" cx={n.x} cy={n.y} r="6" />
            </g>
          ))}
        </svg>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="art__logo logo__dark" src="/logo-512.png" alt="" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="art__logo logo__light" src="/logo-light.png" alt="" />
      </div>
      <p className="art__caption" key={active}>
        {researchAreas[active].title}
      </p>
    </div>
  );
}
