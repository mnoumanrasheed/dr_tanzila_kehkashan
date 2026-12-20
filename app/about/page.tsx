import type { Metadata } from "next";
import { Photo } from "@/components/ui/Photo";
import { Journey } from "@/components/timeline/Journey";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/ui/PageHero";
import { Split } from "@/components/ui/Split";
import { TextLink } from "@/components/ui/TextLink";
import { about, service, site, training } from "@/data/profile";

export const metadata: Metadata = { title: "About", ...(site.url ? { alternates: { canonical: `${site.url}/about` } } : {}) };

export default function Page() {
  return (
    <>
      <PageHero image="about" title="Biography" text="Researcher, teacher and founder of the VLCMatrix Research Lab." />

      <section className="section">
        <Reveal className="container bio">
          <div className="bio__media">
            {site.photo ? (
              <Photo src={site.photo} alt={site.name} sizes="(max-width: 860px) 100vw, 45vw" />
            ) : (
              <>
                <Parallax src="/images/photos/publications.jpg" alt="Illustrative stock photograph; not a portrait of Dr. Kehkashan" sizes="(max-width: 860px) 100vw, 45vw" />
                <span className="bio__caption">Illustrative image, not a faculty portrait</span>
              </>
            )}
          </div>
          <div>
            <h2>{site.name}</h2>
            <p className="statement">{about.paragraphs[0]}</p>
            {about.paragraphs.slice(1).map((p) => (
              <p key={p} className="lead">{p}</p>
            ))}
            <TextLink href="/research">Research areas</TextLink>
          </div>
        </Reveal>
        <Reveal className="container">
          <dl className="factrow">
            <div><dt>Affiliation</dt><dd>{site.affiliation}</dd></div>
            <div><dt>Doctorate</dt><dd>Universiti Teknologi Malaysia, 2024</dd></div>
            <div><dt>Research lab</dt><dd>VLCMatrix, Founder &amp; Head</dd></div>
            <div><dt>Languages</dt><dd>{about.languages.map((l) => l.name).join(" and ")}</dd></div>
          </dl>
        </Reveal>
      </section>

      <section className="section section--soft">
        <div className="container split">
          <div className="split__head">
            <h2>Education and experience</h2>
            <p className="lead">From software development to a doctorate and a research lab.</p>
          </div>
          <Journey />
        </div>
      </section>

      <div id="service">
        <Split title="Academic service" text="Committees, coordination and student-facing roles.">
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
      </div>
    </>
  );
}
