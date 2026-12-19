import Link from "next/link";
import { ArrowRight } from "@/components/ui/Icons";
import { site } from "@/data/profile";
import { Waves } from "./Waves";

export function HeroSection() {
  const [title, ...names] = site.name.split(" "); // "Dr." + first and last name
  const last = names.pop();

  return (
    <section className="hero hero--home" id="content">
      <Waves />
      <div className="container hero__body">
        <p className="hero__place">{site.affiliation}</p>
        <h1>
          <span>
            <i>
              {title} {names.join(" ")} <em>{last}</em>
            </i>
          </span>
        </h1>
        <ul className="hero__roles">
          {site.headline.split(" · ").map((role) => (
            <li key={role}>{role}</li>
          ))}
        </ul>
        <p className="hero__text">{site.subtitle}</p>
        <div className="actions">
          <Link href="/publications" className="btn btn--gold">
            Read the publications <ArrowRight />
          </Link>
          <Link href="/about" className="btn btn--line">Biography</Link>
        </div>
      </div>
      <span className="hero__cue" aria-hidden />
    </section>
  );
}
