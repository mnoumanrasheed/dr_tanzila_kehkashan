import { links, site } from "@/data/profile";
import { ContactForm } from "./ContactForm";
import { ArrowUpRight } from "@/components/ui/Icons";
import { Reveal } from "@/components/motion/Reveal";

export function ContactSection() {
  return (
    <section className="section">
      <Reveal className="container contact">
        <div className="contact__info">
          <h2>Let’s talk about research</h2>
          <p>Open to research collaboration, student mentoring and academic enquiries.</p>
          <address>
            {site.department}
            <br />
            {site.affiliation}
          </address>
          <ul>
            {links.map((l) => (
              <li key={l.url}>
                <a href={l.url} target="_blank" rel="noopener noreferrer">
                  {l.short} <ArrowUpRight width={14} height={14} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ContactForm />
      </Reveal>
    </section>
  );
}
