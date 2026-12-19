import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "./Icons";

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="tlink">
      {children} <ArrowRight />
    </Link>
  );
}
