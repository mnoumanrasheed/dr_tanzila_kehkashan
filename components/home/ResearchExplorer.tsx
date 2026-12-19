"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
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
        <AnimatePresence initial={false}>
          <motion.div key={i} className="explorer__img" initial={{ opacity: 0, scale: 1.12 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.9, ease }}>
            <Image src={`/images/research/${areaImages[i]}.jpg`} alt="" fill sizes="(max-width: 860px) 100vw, 45vw" />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
