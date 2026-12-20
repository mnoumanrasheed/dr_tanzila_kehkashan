import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { Waves } from "@/components/home/Waves";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import { links, site } from "@/data/profile";

export const metadata: Metadata = { title: "Contact", ...(site.url ? { alternates: { canonical: `${site.url}/contact` } } : {}) };

const linkedin = links.find((l) => l.short === "LinkedIn")!.url;

export default function Page() {
  return (
    <>
      <section className="hero hero--home" id="content">
        <Waves />
        <div className="container hero__body">
          <p className="hero__place">{site.affiliation}</p>
          <h1>
            <span>
              <i>
                Get in <em>touch</em>
              </i>
            </span>
          </h1>
          <p className="hero__text">For research-related, student mentoring and academic enquiries, explore the profiles and contact options below.</p>
          <div className="actions">
            <a href="#form" className="btn btn--gold">
              Write a message <ArrowRight />
            </a>
            <a href={linkedin} target="_blank" rel="noopener noreferrer" className="btn btn--line">
              LinkedIn
            </a>
          </div>
        </div>
        <span className="hero__cue" aria-hidden />
      </section>

      <section className="section section--soft" id="form">
        <Reveal className="container reach">
          <div>
            <h2>Prepare a message</h2>
            <p className="lead">Choose a subject and write a few lines. The form copies your message and opens LinkedIn for you to send it.</p>
            <address>
              {site.department}
              <br />
              {site.affiliation}
            </address>
          </div>
          <ContactForm />
        </Reveal>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="row-head">
            <h2>Profiles and records</h2>
          </Reveal>
          <ul className="profiles">
            {links.map((l, i) => (
              <li key={l.url}>
                <Reveal delay={(i % 5) * 0.06}>
                  <a href={l.url} target="_blank" rel="noopener noreferrer">
                    <ArrowUpRight />
                    <strong>{l.short}</strong>
                    <span>{l.label}</span>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
