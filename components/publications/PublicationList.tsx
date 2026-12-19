"use client";

import { motion } from "framer-motion";
import { ease } from "@/components/motion/ease";
import { ArrowUpRight } from "@/components/ui/Icons";
import type { Publication } from "@/data/profile";

export function PublicationList({ items }: { items: Publication[] }) {
  return (
    <ul className="pubs">
      {items.map((p, i) => (
        <motion.li
          key={p.id}
          className="pub"
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, margin: "-40px" }}
          transition={{ delay: (i % 4) * 0.08 }}
        >
          {/* the gold rule draws itself, then the paper rises into place */}
          <motion.i
            className="pub__rule"
            variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1 } }}
            transition={{ duration: 1.3, delay: (i % 4) * 0.08, ease }}
            aria-hidden
          />
          <motion.div
            className="pub__row"
            variants={{ hidden: { opacity: 0, y: 26 }, shown: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.8, delay: (i % 4) * 0.08 + 0.15, ease }}
          >
            <span className="pub__y">{p.year}</span>
            <div className="pub__body">
              <h3>{p.title}</h3>
              <p>
                {p.kind === "article" ? "Article" : "Conference"} · {p.venue}
              </p>
            </div>
            {p.doi ? (
              <a
                className="pub__doi"
                href={`https://doi.org/${p.doi}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open DOI for ${p.title}`}
              >
                DOI <ArrowUpRight width={14} height={14} />
              </a>
            ) : (
              <span className="pub__none">Faculty list</span>
            )}
          </motion.div>
        </motion.li>
      ))}
    </ul>
  );
}
