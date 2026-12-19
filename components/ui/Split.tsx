import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { TextLink } from "./TextLink";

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
