"use client";

import { useEffect, useRef } from "react";

/** Live 3D surface of points and lines (a nod to the lab's "matrix"), drawn on a plain canvas. */
export function Waves() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const COLS = 46, ROWS = 26;
    let w = 0, h = 0, frame = 0, visible = true, mx = 0, my = 0, tx = 0, ty = 0;

    const draw = (time: number) => {
      const t = time / 1000;
      tx += (mx - tx) * 0.04;
      ty += (my - ty) * 0.04;
      ctx.clearRect(0, 0, w, h);

      const yaw = Math.sin(t * 0.12) * 0.22 + tx * 0.35;
      const pitch = 0.46 + ty * 0.14;
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      const focal = Math.max(w, 900) * 0.62;

      const pts: { x: number; y: number; z: number; lift: number }[] = [];
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const x = (c / (COLS - 1) - 0.5) * 26;
          const z = (r / (ROWS - 1) - 0.5) * 14;
          const lift =
            Math.sin(x * 0.55 + t * 0.9) * 0.55 +
            Math.cos(z * 0.8 - t * 0.7) * 0.45 +
            Math.sin((x + z) * 0.3 + t * 0.5) * 0.4;
          const rx = x * cy - z * sy;
          const rz = x * sy + z * cy;
          const ry = lift * cp - rz * sp;
          const depth = lift * sp + rz * cp + 13;
          const k = focal / depth;
          pts.push({ x: w / 2 + rx * k, y: h * 0.8 - ry * k, z: depth, lift });
        }
      }

      ctx.lineWidth = 1.2;
      for (let r = 0; r < ROWS; r++) {
        const fade = Math.max(0, Math.min(1, (22 - pts[r * COLS + COLS / 2].z) / 14));
        ctx.strokeStyle = `rgba(217, 180, 138, ${0.16 + fade * 0.6})`;
        ctx.beginPath();
        for (let c = 0; c < COLS; c++) {
          const p = pts[r * COLS + c];
          if (c) ctx.lineTo(p.x, p.y);
          else ctx.moveTo(p.x, p.y);
        }
        ctx.stroke();
      }
      for (const p of pts) {
        const fade = Math.max(0, Math.min(1, (22 - p.z) / 14));
        ctx.fillStyle = `rgba(255, 255, 255, ${fade * (0.3 + Math.max(0, p.lift) * 0.5)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 0.8 + fade * 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (time: number) => {
      if (visible) draw(time);
      frame = requestAnimationFrame(loop);
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now());
    };
    const move = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };
    const seen = new IntersectionObserver(([e]) => (visible = e.isIntersecting));

    resize();
    window.addEventListener("resize", resize);
    if (!still) {
      window.addEventListener("pointermove", move, { passive: true });
      seen.observe(canvas);
      frame = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} className="hero__canvas" aria-hidden />;
}
