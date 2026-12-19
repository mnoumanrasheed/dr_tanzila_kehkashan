import { Reveal } from "@/components/motion/Reveal";
import { ArrowUpRight } from "@/components/ui/Icons";
import { TextLink } from "@/components/ui/TextLink";
import { about, publications } from "@/data/profile";

/* Each field is shown with a paper that was actually published in it. */
const fields = [
  { name: "Healthcare", paper: "gastro-transformer" },
  { name: "Agriculture", paper: "wheat-swin" },
  { name: "Cybersecurity", paper: "phishing" },
  { name: "Video captioning", paper: "video-captioning" },
  { name: "Agentic AI", paper: "agentic-ai-eval" },
].map((f) => ({ ...f, ...publications.find((p) => p.id === f.paper)! }));

export function IntroSection() {
  return (
    <section className="section">
      <div className="container">
        <Reveal className="focus__head">
          <div>
            <h2>Research that reaches into the real world</h2>
            <TextLink href="/about">Full biography</TextLink>
          </div>
          <p>{about.paragraphs[0]}</p>
        </Reveal>

        <ul className="focus">
          {fields.map((f, i) => (
            <li key={f.name}>
              <Reveal delay={i * 0.06}>
                <a href={`https://doi.org/${f.doi}`} target="_blank" rel="noopener noreferrer">
                  <h3>{f.name}</h3>
                  <p>{f.title}</p>
                  <span>
                    {f.venue}, {f.year}
                  </span>
                  <ArrowUpRight />
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
