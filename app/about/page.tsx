import type { Metadata } from "next";
import { Journey, Parallax, Reveal, ScrollText } from "@/components/Live";
import { PageHero, TextLink } from "@/components/Ui";
import { about, site } from "@/data/profile";

export const metadata: Metadata = { title: "About" };

export default function Page() {
  return (
    <>
      <PageHero image="about" title="Biography" text="Researcher, teacher and founder of the VLCMatrix Research Lab." />

      <section className="section">
        <Reveal className="container bio">
          <div className="bio__media">
            {site.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={site.photo} alt={site.name} />
            ) : (
              <Parallax src="/images/publications.jpg" sizes="(max-width: 860px) 100vw, 45vw" />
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

      <section className="section">
        <div className="container">
          <ScrollText text="Alongside research, the work is teaching, supervising postgraduate students and looking after academic quality." />
          <TextLink href="/teaching">Teaching and supervision</TextLink>
        </div>
      </section>
    </>
  );
}
