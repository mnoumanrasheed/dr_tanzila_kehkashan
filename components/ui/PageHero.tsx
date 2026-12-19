
import type { ReactNode } from "react";
import { Photo } from "@/components/ui/Photo";

/** Full-width photo with a dark wash, used at the top of every page. */
export function PageHero({
  image,
  title,
  text,
  children,
}: {
  image: string;
  title: string;
  text: string;
  children?: ReactNode;
}) {
  return (
    <section className="hero" id="content">
      <Photo src={`/images/photos/${image}.jpg`} preload fetchPriority="high" className="hero__img" />
      <div className="container hero__body hero__body--center">
        <h1>{title}</h1>
        <p className="hero__text">{text}</p>
        {children}
      </div>
      <span className="hero__cue" aria-hidden />
    </section>
  );
}
