import Link from "next/link";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { lab } from "@/data/profile";

export function LabSection() {
  return (
    <section className="band">
      <Parallax src="/images/photos/lab.jpg" />
      <Reveal className="container">
        <h2>{lab.name}</h2>
        <p>{lab.description}</p>
        <ul className="band__pillars">
          {lab.pillars.map((p) => (
            <li key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
        <Link href="/research#lab" className="btn btn--light">About the lab</Link>
      </Reveal>
    </section>
  );
}
