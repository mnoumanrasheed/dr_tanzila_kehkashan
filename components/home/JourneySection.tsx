import { Journey } from "@/components/timeline/Journey";
import { TextLink } from "@/components/ui/TextLink";

export function JourneySection() {
  return (
    <section className="section section--soft">
      <div className="container split">
        <div className="split__head">
          <h2>The path so far</h2>
          <p className="lead">From software development to a doctorate and a research lab.</p>
          <TextLink href="/about">Education and experience</TextLink>
        </div>
        <Journey />
      </div>
    </section>
  );
}
