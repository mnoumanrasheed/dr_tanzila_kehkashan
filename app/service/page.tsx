import type { Metadata } from "next";
import { PageHero, Split } from "@/components/Ui";
import { service, training } from "@/data/profile";

export const metadata: Metadata = { title: "Academic Service" };

export default function Page() {
  return (
    <>
      <PageHero image="service" title="Work beyond the classroom" text="Committees, coordination and student-facing roles." />
      <Split title="Service roles">
        <ul className="columns columns--one">
          {service.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </Split>
      <Split soft title="Professional development" text="Certificates from Universiti Teknologi Malaysia, 2021.">
        <ul className="columns columns--one">
          {training.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </Split>
    </>
  );
}
