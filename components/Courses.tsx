"use client";

import { useState } from "react";
import { courses } from "@/data/profile";

const levels = ["Undergraduate", "Graduate"] as const;

export function Courses() {
  const [level, setLevel] = useState<(typeof levels)[number]>("Undergraduate");
  return (
    <>
      <div className="tabs tools" role="group" aria-label="Course level">
        {levels.map((l) => (
          <button key={l} aria-pressed={level === l} onClick={() => setLevel(l)}>
            {l}
            <sup>{courses[l].length}</sup>
          </button>
        ))}
      </div>
      <ul className="columns">
        {courses[level].map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
    </>
  );
}
