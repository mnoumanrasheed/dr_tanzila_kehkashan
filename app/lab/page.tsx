import type { Metadata } from "next";
import { PageHero, Split } from "@/components/Ui";
import { lab } from "@/data/profile";

export const metadata: Metadata = { title: "Research Lab" };

export default function Page() {
  return (
    <>
      <PageHero image="lab" title={lab.name} text={lab.full} />
      <Split title="Where vision meets language">
        <p className="statement">{lab.description}</p>
        <p className="lead">{lab.collaboration}</p>
        <p className="actions">
          <a className="btn btn--dark" href={lab.url} target="_blank" rel="noopener noreferrer">VLCMatrix on LinkedIn</a>
        </p>
      </Split>
      <Split soft title="What the group studies">
        <ul className="index">
          {lab.pillars.map((p) => (
            <li key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
      </Split>
    </>
  );
}
