import { Reveal } from "@/components/motion/Reveal";
import { PublicationList } from "@/components/publications/PublicationList";
import { TextLink } from "@/components/ui/TextLink";
import { publications } from "@/data/profile";
import { YearChart } from "./YearChart";

export function PublicationsSection() {
  const latest = publications.filter((p) => p.kind === "article").slice(0, 4);

  return (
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
  );
}
