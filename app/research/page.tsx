import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Split } from "@/components/ui/Split";
import { keywords, lab, researchAreas, site } from "@/data/profile";

export const metadata: Metadata = { title: "Research", ...(site.url ? { alternates: { canonical: `${site.url}/research` } } : {}) };

export default function Page() {
  return (
    <>
      <PageHero image="research" title="Research" text="Research areas and the VLCMatrix Research Lab." />
      <Split title="Research areas" href="/publications" cta="See the publications">
        <ul className="index">
          {researchAreas.map((a) => (
            <li key={a.tag}>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </li>
          ))}
        </ul>
      </Split>
      <div id="lab">
        <Split soft title={lab.name} text={lab.full}>
          <p className="statement">{lab.description}</p>
          <ul className="index">
            {lab.pillars.map((p) => (
              <li key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
          <p className="note">{lab.collaboration}</p>
          <p className="actions">
            <a className="btn btn--dark" href={lab.url} target="_blank" rel="noopener noreferrer">VLCMatrix on LinkedIn</a>
          </p>
        </Split>
      </div>
      <Split title="Topics">
        <ul className="columns">
          {keywords.map((k) => (
            <li key={k}>{k}</li>
          ))}
        </ul>
      </Split>
    </>
  );
}
