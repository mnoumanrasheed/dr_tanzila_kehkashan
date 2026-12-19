"use client";

import { motion, useScroll } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { timeline } from "@/data/profile";

/** Career timeline whose line draws itself while scrolling. */
export function Journey() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.55"] });
  return (
    <ol ref={ref} className="journey">
      <motion.span className="journey__line" style={{ scaleY: scrollYProgress }} aria-hidden />
      {[...timeline].reverse().map((t) => (
        <li key={t.period + t.title}>
          <Reveal>
            <span>{t.period}</span>
            <h3>{t.title}</h3>
            <p>{t.sub}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
