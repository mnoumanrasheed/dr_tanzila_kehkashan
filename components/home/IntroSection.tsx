import { ScrollText } from "@/components/motion/ScrollText";
import { Reveal } from "@/components/motion/Reveal";
import { TextLink } from "@/components/ui/TextLink";
import { about } from "@/data/profile";

export function IntroSection() {
  return (
    <section className="section">
      <div className="container">
        <ScrollText text={about.paragraphs[1]} />
        <Reveal className="intro">
          <p className="lead">{about.paragraphs[0]}</p>
          <TextLink href="/about">Full biography</TextLink>
        </Reveal>
      </div>
    </section>
  );
}
