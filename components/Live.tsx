"use client";

import { AnimatePresence, motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import { publications, researchAreas, timeline } from "@/data/profile";

const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

/** A sentence that lights up word by word as it is scrolled. */
export function ScrollText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.5"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className="scrolltext">
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </p>
  );
}

/** Photo that moves slower than the page. */
export function Parallax({ src, sizes = "100vw" }: { src: string; sizes?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-9%", "9%"]);
  return (
    <div ref={ref} className="parallax">
      <motion.div className="parallax__inner" style={{ y }}>
        <Image src={src} alt="" fill sizes={sizes} />
      </motion.div>
    </div>
  );
}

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
            <Image src={`/images/area-${areaImages[i]}.jpg`} alt="" fill sizes="(max-width: 860px) 100vw, 45vw" />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/** Publications listed on this site, counted per year. */
export function YearChart() {
  const years = [...new Set(publications.map((p) => p.year))].sort();
  const count = (y: number) => publications.filter((p) => p.year === y).length;
  const max = Math.max(...years.map(count));
  return (
    <figure className="chart">
      <div className="chart__bars">
        {years.map((y, i) => (
          <div key={y}>
            <span>{count(y)}</span>
            <motion.i
              style={{ height: `${(count(y) / max) * 180}px` }}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, delay: i * 0.1, ease }}
            />
            <small>{y}</small>
          </div>
        ))}
      </div>
      <figcaption>Publications listed on this site, by year</figcaption>
    </figure>
  );
}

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
