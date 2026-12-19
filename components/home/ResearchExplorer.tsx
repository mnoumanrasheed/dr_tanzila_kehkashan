"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Photo } from "@/components/ui/Photo";
import { useState } from "react";
import { ease } from "@/components/motion/ease";
import { researchAreas } from "@/data/profile";

const areaImages = ["vision", "language", "explain", "society", "agentic", "data"];

/** Hover or focus a research area and the photograph changes with it. */
export function ResearchExplorer() {
  const [i, setI] = useState(0);
  return (
    <div className="explorer">
      <ul>
        {researchAreas.map((a, n) => (
          <li key={a.tag}>
            <button onMouseEnter={() => setI(n)} onFocus={() => setI(n)} onClick={() => setI(n)} aria-expanded={i === n}>
              {a.title}
            </button>
            <AnimatePresence initial={false}>
              {i === n && (
                <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease }}>
                  {a.text}
                </motion.p>
              )}
            </AnimatePresence>
          </li>
        ))}
      </ul>
      <div className="explorer__media">
        {areaImages.map((name, n) => (
          <div key={name} className={`explorer__img ${i === n ? "is-on" : ""}`}>
            <Photo src={`/images/research/${name}.jpg`} sizes="(max-width: 860px) 100vw, 45vw" />
          </div>
        ))}
      </div>
    </div>
  );
}
