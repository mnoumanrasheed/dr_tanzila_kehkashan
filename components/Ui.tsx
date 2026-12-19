import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "./Live";
import { ArrowRight } from "./Icons";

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
      <Image src={`/images/${image}.jpg`} alt="" fill preload sizes="100vw" className="hero__img" />
      <div className="container hero__body hero__body--center">
        <h1>{title}</h1>
        <p className="hero__text">{text}</p>
        {children}
      </div>
      <span className="hero__cue" aria-hidden />
    </section>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="tlink">
      {children} <ArrowRight />
    </Link>
  );
}

/** Editorial section: heading column on the left, content on the right. */
export function Split({
  title,
  text,
  href,
  cta,
  soft,
  children,
}: {
  title: string;
  text?: string;
  href?: string;
  cta?: string;
  soft?: boolean;
  children: ReactNode;
}) {
  return (
    <section className={`section ${soft ? "section--soft" : ""}`}>
      <Reveal className="container split">
        <div className="split__head">
          <h2>{title}</h2>
          {text && <p className="lead">{text}</p>}
          {href && cta && <TextLink href={href}>{cta}</TextLink>}
        </div>
        <div>{children}</div>
      </Reveal>
    </section>
  );
}
