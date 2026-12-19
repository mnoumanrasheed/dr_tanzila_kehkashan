"use client";

import { useState } from "react";
import { publications } from "@/data/profile";
import { Search } from "@/components/ui/Icons";
import { PublicationList } from "./PublicationList";

const tabs = [
  { id: "all", label: "All" },
  { id: "article", label: "Journal articles" },
  { id: "conference", label: "Conference papers" },
] as const;

export function Publications() {
  const [kind, setKind] = useState<(typeof tabs)[number]["id"]>("all");
  const [q, setQ] = useState("");
  const term = q.trim().toLowerCase();
  const list = publications
    .filter((p) => kind === "all" || p.kind === kind)
    .filter((p) => !term || `${p.title} ${p.venue} ${p.year}`.toLowerCase().includes(term))
    .sort((a, b) => b.year - a.year);

  return (
    <>
      <div className="tools">
        <div className="tabs" role="group" aria-label="Filter publications">
          {tabs.map((t) => (
            <button key={t.id} aria-pressed={kind === t.id} onClick={() => setKind(t.id)}>
              {t.label}
              <sup>{publications.filter((p) => t.id === "all" || p.kind === t.id).length}</sup>
            </button>
          ))}
        </div>
        <label className="search">
          <Search />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search title, venue or year"
            aria-label="Search publications"
          />
        </label>
      </div>
      <PublicationList items={list} />
      {list.length === 0 && <p className="note">No publications match your search.</p>}
    </>
  );
}
