"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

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
