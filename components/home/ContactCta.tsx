import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

export function ContactCta() {
  return (
    <section className="cta">
      <Reveal className="container cta__row">
        <p>Open to research collaboration, student mentoring and academic enquiries.</p>
        <Link href="/contact" className="btn btn--dark">Get in touch</Link>
      </Reveal>
    </section>
  );
}
