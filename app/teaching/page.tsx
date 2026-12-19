import type { Metadata } from "next";
import { Courses } from "@/components/Courses";
import { PageHero, Split } from "@/components/Ui";
import { supervision } from "@/data/profile";

export const metadata: Metadata = { title: "Teaching" };

export default function Page() {
  return (
    <>
      <PageHero image="teaching" title="Courses and supervision" text="Undergraduate and graduate teaching, from programming fundamentals to deep learning." />
      <Split title="Taught at university level">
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
    </>
  );
}
