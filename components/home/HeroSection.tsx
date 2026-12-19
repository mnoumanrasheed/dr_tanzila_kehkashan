import Link from "next/link";
import { site } from "@/data/profile";
import { Globe } from "./Globe";

export function HeroSection() {
  return (
    <section className="hero hero--home" id="content">
      <Globe />
      <div className="container hero__body">
        <h1>
          <span><i>Dr. Tanzila</i></span>
          <span><i>Kehkashan</i></span>
        </h1>
        <p className="hero__role">{site.headline}</p>
        <p className="hero__text">{site.subtitle}</p>
        <div className="actions">
          <Link href="/publications" className="btn btn--light">Read the publications</Link>
          <Link href="/about" className="btn btn--line">Biography</Link>
        </div>
      </div>
      <dl className="container hero__facts">
        <div><dt>Affiliation</dt><dd>{site.affiliation}</dd></div>
        <div><dt>Doctorate</dt><dd>Universiti Teknologi Malaysia</dd></div>
        <div><dt>Collaborations</dt><dd>Malaysia, Qatar, Jordan, Saudi Arabia</dd></div>
      </dl>
    </section>
  );
}
