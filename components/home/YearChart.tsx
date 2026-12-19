"use client";

import { motion } from "framer-motion";
import { ease } from "@/components/motion/ease";
import { publications } from "@/data/profile";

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
