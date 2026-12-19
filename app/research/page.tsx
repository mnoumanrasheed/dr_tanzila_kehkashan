import type { Metadata } from "next";
import { PageHero, Split } from "@/components/Ui";
import { keywords, researchAreas } from "@/data/profile";

export const metadata: Metadata = { title: "Research" };

export default function Page() {
  return (
    <>
      <PageHero image="research" title="Accurate, interpretable and efficient AI" text="From clinical imaging to crop disease and cybersecurity." />
      <Split title="Six directions of work" href="/publications" cta="See the publications">
        <ul className="index">
          {researchAreas.map((a) => (
            <li key={a.tag}>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </li>
          ))}
        </ul>
      </Split>
      <Split soft title="Topics">
        <ul className="columns">
          {keywords.map((k) => (
            <li key={k}>{k}</li>
          ))}
        </ul>
      </Split>
    </>
  );
}
