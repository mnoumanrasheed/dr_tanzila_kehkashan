import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/Icons";
import { Journey, Parallax, ResearchExplorer, Reveal, ScrollText, YearChart } from "@/components/Live";
import { ContactSection } from "@/components/ContactSection";
import { Globe } from "@/components/Globe";
import { PublicationList } from "@/components/PublicationList";
import { TextLink } from "@/components/Ui";
import { about, courses, lab, publications, repos, service, site, supervision, training } from "@/data/profile";

export default function Home() {
  const latest = publications.filter((p) => p.kind === "article").slice(0, 4);
  const features = [
    { href: "/teaching", image: "teaching", title: "Teaching and supervision", text: `${courses.Undergraduate.length + courses.Graduate.length} courses across undergraduate and graduate programmes, and ${supervision.length} Master’s theses supervised at the University of Lahore.`, cta: "Courses and students" },
    { href: "/service", image: "service", title: "Academic service", text: `${service.length} university roles, from quality coordination to committee leadership, with ${training.length} professional-development certificates.`, cta: "Service record" },
    { href: "/resources", image: "resources", title: "Open course material", text: `${repos.length} public repositories with learning notes on vision, language and deep learning, and a publication archive.`, cta: "Browse the repositories" },
  ];

  return (
    <>
      <section className="hero hero--home" id="content">
        <Globe />
        <div className="container hero__body">
          <h1>
            <span><i>Dr. Tanzila</i></span>
            <span><i>Kehkashan</i></span>
          </h1>
          <p className="hero__role">AI researcher and founder of the VLCMatrix Research Lab</p>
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

      <section className="section">
        <div className="container">
          <ScrollText text="Research that helps machines see and read, built to be explainable and useful in healthcare, agriculture and security." />
          <Reveal className="intro">
            <p className="lead">{about.paragraphs[0]}</p>
            <TextLink href="/about">Full biography</TextLink>
          </Reveal>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <Reveal className="row-head">
            <h2>Areas of research</h2>
            <TextLink href="/research">All research areas</TextLink>
          </Reveal>
          <ResearchExplorer />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="pubhead">
            <div>
              <h2>Published work</h2>
              <p className="lead">Journal articles and conference papers on medical imaging, language, agriculture and security.</p>
              <TextLink href="/publications">All publications</TextLink>
            </div>
            <YearChart />
          </Reveal>
          <Reveal>
            <PublicationList items={latest} />
          </Reveal>
        </div>
      </section>

      <section className="band">
        <Parallax src="/images/lab.jpg" />
        <Reveal className="container">
          <h2>{lab.name}</h2>
          <p>{lab.description}</p>
          <ul className="band__pillars">
            {lab.pillars.map((p) => (
              <li key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
          <Link href="/lab" className="btn btn--light">Visit the lab page</Link>
        </Reveal>
      </section>

      <section className="section section--soft">
        <div className="container split">
          <div className="split__head sticky">
            <h2>The path so far</h2>
            <p className="lead">From software development to a doctorate and a research lab.</p>
            <TextLink href="/about">Education and experience</TextLink>
          </div>
          <Journey />
        </div>
      </section>

      <section className="panels">
        {features.map((f) => (
          <Link key={f.href} href={f.href} className="panel">
            <Image src={`/images/${f.image}.jpg`} alt="" fill sizes="(max-width: 860px) 100vw, 60vw" />
            <div>
              <h2>{f.title}</h2>
              <p>{f.text}</p>
              <span>{f.cta} <ArrowRight /></span>
            </div>
          </Link>
        ))}
      </section>

      <ContactSection />
    </>
  );
}
