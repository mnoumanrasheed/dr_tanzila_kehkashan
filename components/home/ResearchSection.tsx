import { Reveal } from "@/components/motion/Reveal";
import { TextLink } from "@/components/ui/TextLink";
import { ResearchExplorer } from "./ResearchExplorer";

export function ResearchSection() {
  return (
    <section className="section section--dark">
      <div className="container">
        <Reveal className="row-head">
          <h2>Areas of research</h2>
          <TextLink href="/research">All research areas</TextLink>
        </Reveal>
        <ResearchExplorer />
      </div>
    </section>
  );
}
