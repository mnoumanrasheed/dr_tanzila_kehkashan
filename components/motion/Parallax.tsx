"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Photo } from "@/components/ui/Photo";
import { useRef } from "react";

/** Photo that moves slower than the page. */
export function Parallax({ src, sizes = "100vw", alt = "" }: { src: string; sizes?: string; alt?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-9%", "9%"]);
  return (
    <div ref={ref} className="parallax">
      <motion.div className="parallax__inner" style={{ y }}>
        <Photo src={src} sizes={sizes} alt={alt} />
      </motion.div>
    </div>
  );
}
