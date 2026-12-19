import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { ArrowRight } from "@/components/ui/Icons";
import { courses, repos, service, supervision, training } from "@/data/profile";

export function FeaturePanels() {
  const features = [
    { href: "/teaching", image: "teaching", title: "Teaching and supervision", text: `${courses.Undergraduate.length + courses.Graduate.length} courses across undergraduate and graduate programmes, and ${supervision.length} Master’s theses supervised at the University of Lahore.`, cta: "Courses and students" },
    { href: "/about#service", image: "service", title: "Academic service", text: `${service.length} university roles, from quality coordination to committee leadership, with ${training.length} professional-development certificates.`, cta: "Service record" },
    { href: "/teaching#code", image: "resources", title: "Open course material", text: `${repos.length} public repositories with learning notes on vision, language and deep learning, and a publication archive.`, cta: "Browse the repositories" },
  ];

  return (
    <section className="panels">
      {features.map((f) => (
        <Link key={f.href} href={f.href} className="panel">
          <Photo src={`/images/photos/${f.image}.jpg`} sizes="(max-width: 860px) 100vw, 60vw" />
          <div>
            <h2>{f.title}</h2>
            <p>{f.text}</p>
            <span>{f.cta} <ArrowRight /></span>
          </div>
        </Link>
      ))}
    </section>
  );
}
