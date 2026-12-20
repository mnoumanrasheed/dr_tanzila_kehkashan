import type { Metadata } from "next";
import { Courses } from "@/components/teaching/Courses";
import { ArrowUpRight } from "@/components/ui/Icons";
import { PageHero } from "@/components/ui/PageHero";
import { Split } from "@/components/ui/Split";
import { repos, site, supervision } from "@/data/profile";

export const metadata: Metadata = { title: "Teaching", ...(site.url ? { alternates: { canonical: `${site.url}/teaching` } } : {}) };

export default function Page() {
  return (
    <>
      <PageHero image="teaching" title="Teaching" text="Courses, thesis supervision and open course material." />
      <Split title="Courses taught" text="Entries listed by the University of Lahore faculty profile; not necessarily complete career totals.">
        <Courses />
      </Split>
      <Split soft title="Master’s theses" text="Postgraduate students supervised at the University of Lahore.">
        <ul className="columns">
          {supervision.map((s) => (
            <li key={s.name}>
              {s.name}
              {s.years && <span>{s.years}</span>}
            </li>
          ))}
        </ul>
      </Split>
      <div id="code">
        <Split title="Code and course material" text="Public repositories on GitHub.">
          <ul className="index">
            {repos.map((r) => (
              <li key={r.name}>
                <h3>
                  <a href={r.url} target="_blank" rel="noopener noreferrer">
                    {r.name} <ArrowUpRight width={16} height={16} />
                  </a>
                </h3>
                <p>{r.text}</p>
              </li>
            ))}
          </ul>
        </Split>
      </div>
    </>
  );
}
