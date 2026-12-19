"use client";

import { useEffect, useRef } from "react";
import land from "@/data/land.json";

type V = [number, number, number];
const rad = Math.PI / 180;
const vec = (lat: number, lon: number): V => [
  Math.cos(lat * rad) * Math.sin(lon * rad),
  Math.sin(lat * rad),
  Math.cos(lat * rad) * Math.cos(lon * rad),
];

/* Home base and the collaboration countries reported on the university profile. */
const home = vec(32.08, 72.67);
const places = [
  { name: "Malaysia", at: vec(3.14, 101.69) },
  { name: "Qatar", at: vec(25.29, 51.53) },
  { name: "Jordan", at: vec(31.95, 35.93) },
  { name: "Saudi Arabia", at: vec(21.5, 42.5) },
];

/** Point along the great circle from a to b, lifted off the surface in the middle. */
function arc(a: V, b: V, t: number): V {
  const w = Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]);
  const k1 = Math.sin((1 - t) * w) / Math.sin(w);
  const k2 = Math.sin(t * w) / Math.sin(w);
  const lift = 1 + Math.sin(Math.PI * t) * w * 0.28;
  return [0, 1, 2].map((i) => (a[i] * k1 + b[i] * k2) * lift) as V;
}

export function Globe() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dots: V[] = [];
    for (let i = 0; i < land.length; i += 2) dots.push(vec(land[i], land[i + 1]));

    let w = 0, h = 0, cx = 0, cy = 0, R = 0, frame = 0, visible = true;
    let drag = 0, last: number | null = null, mx = 0;

    const draw = (time: number) => {
      const t = time / 1000;
      const yaw = -(62 * rad) + Math.sin(t * 0.16) * 0.42 + drag + mx * 0.15;
      const tilt = 22 * rad;
      const cyaw = Math.cos(yaw), syaw = Math.sin(yaw), ct = Math.cos(tilt), st = Math.sin(tilt);
      const project = ([x, y, z]: V) => {
        const x1 = x * cyaw + z * syaw;
        const z1 = -x * syaw + z * cyaw;
        const y2 = y * ct - z1 * st;
        const z2 = y * st + z1 * ct;
        return { x: cx + x1 * R, y: cy - y2 * R, z: z2 };
      };

      ctx.clearRect(0, 0, w, h);
      const halo = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.35);
      halo.addColorStop(0, "rgba(90, 125, 220, 0.3)");
      halo.addColorStop(1, "rgba(90, 125, 220, 0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);
      const body = ctx.createRadialGradient(cx - R * 0.4, cy - R * 0.45, R * 0.1, cx, cy, R);
      body.addColorStop(0, "#1d2c5c");
      body.addColorStop(1, "#080d21");
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      for (const d of dots) {
        const p = project(d);
        if (p.z <= 0) continue;
        ctx.fillStyle = `rgba(168, 190, 255, ${0.18 + p.z * 0.6})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, (R / 330) * (0.6 + p.z), 0, Math.PI * 2);
        ctx.fill();
      }

      places.forEach((place, i) => {
        const head = (t * 0.28 + i * 0.25) % 1.4;
        for (let s = 0; s < 60; s++) {
          const a = project(arc(home, place.at, s / 60));
          const b = project(arc(home, place.at, (s + 1) / 60));
          if (a.z < 0 && b.z < 0) continue;
          const glow = Math.max(0, 1 - Math.abs(head - s / 60) * 5);
          ctx.strokeStyle = `rgba(240, 200, 145, ${0.3 + glow * 0.7})`;
          ctx.lineWidth = 1 + glow * 2.2;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      });

      ctx.font = `500 ${w < 700 ? 11 : 13}px Inter Variable, system-ui, sans-serif`;
      [{ name: "Sargodha", at: home }, ...places].forEach((place, i) => {
        const p = project(place.at);
        if (p.z < 0.15) return;
        const ring = (t * 0.7 + i * 0.3) % 1;
        ctx.strokeStyle = `rgba(240, 200, 145, ${1 - ring})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3 + ring * (i ? 10 : 18), 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = "#f4d3a4";
        ctx.beginPath();
        ctx.arc(p.x, p.y, i ? 3 : 4.5, 0, Math.PI * 2);
        ctx.fill();
        // labels are placed so that neighbouring countries do not collide
        const [dx, dy] = [[10, -10], [10, 16], [10, 14], [-52, -8], [-84, 18]][i];
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, p.z * 1.6)})`;
        ctx.fillText(place.name, p.x + dx, p.y + dy);
      });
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
      const wide = w > 900;
      R = wide ? Math.min(h * 0.38, w * 0.25) : Math.min(w * 0.42, h * 0.2);
      cx = wide ? w * 0.72 : w / 2;
      cy = wide ? h * 0.5 : 92 + R;
      draw(performance.now());
    };
    const down = (e: PointerEvent) => {
      last = e.clientX;
      canvas.setPointerCapture(e.pointerId);
    };
    const up = () => (last = null);
    const move = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      if (last === null) return;
      drag += (e.clientX - last) * 0.006;
      last = e.clientX;
    };
    const seen = new IntersectionObserver(([e]) => (visible = e.isIntersecting));

    resize();
    window.addEventListener("resize", resize);
    if (!still) {
      canvas.addEventListener("pointerdown", down);
      canvas.addEventListener("pointerup", up);
      canvas.addEventListener("pointercancel", up);
      window.addEventListener("pointermove", move, { passive: true });
      seen.observe(canvas);
      frame = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className="hero__canvas"
      role="img"
      aria-label="Globe showing research collaborations from Sargodha with Malaysia, Qatar, Jordan and Saudi Arabia"
    />
  );
}
