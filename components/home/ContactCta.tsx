import Link from "next/link";
import { topics } from "@/components/contact/topics";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowRight } from "@/components/ui/Icons";

export function ContactCta() {
  return (
    <section className="cta">
      <Reveal className="container cta__grid">
        <div>
          <h2>
            Let’s talk about <em>research</em>
          </h2>
          <p>For research-related, student mentoring and academic enquiries, explore the profiles and contact options below.</p>
          <Link href="/contact" className="btn btn--gold">
            Get in touch <ArrowRight />
          </Link>
        </div>
        <ul>
          {topics.map((t) => (
            <li key={t.id}>
              <Link href={`/contact?topic=${t.id}#form`}>
                {t.label} <ArrowRight />
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
