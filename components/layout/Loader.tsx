"use client";

import { useEffect, useState } from "react";
import { LoaderArt } from "./LoaderArt";

/** Covers the first paint until the first screen (including its photo) is ready. */
export function Loader() {
  const [state, setState] = useState<"show" | "leave" | "gone">("show");

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const finish = () => {
      clearTimeout(cap);
      // stay a moment so the animation never just flashes
      timer = setTimeout(() => setState("leave"), Math.max(0, 700 - performance.now()));
    };
    const cap = setTimeout(finish, 3000); // a slow connection must not trap the visitor
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    return () => {
      clearTimeout(cap);
      clearTimeout(timer);
      window.removeEventListener("load", finish);
    };
  }, []);

  if (state === "gone") return null;
  return (
    <div className={`loader ${state === "leave" ? "is-leaving" : ""}`} onTransitionEnd={() => setState("gone")}>
      <LoaderArt />
    </div>
  );
}
