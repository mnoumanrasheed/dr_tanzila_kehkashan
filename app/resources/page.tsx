import type { Metadata } from "next";
import { ArrowUpRight } from "@/components/Icons";
import { PageHero, Split } from "@/components/Ui";
import { repos } from "@/data/profile";

export const metadata: Metadata = { title: "Resources" };

export default function Page() {
  return (
    <>
      <PageHero image="resources" title="Code and course material" text="Public repositories with learning notes, course material and a publication archive." />
      <Split title="On GitHub">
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
    </>
  );
}
