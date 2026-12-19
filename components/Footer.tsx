import Link from "next/link";
import { links, nav, site } from "@/data/profile";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Link href="/" className="brand">
            <Logo size={64} />
            <span className="brand__name">{site.name}</span>
          </Link>
          <p>
            {site.department}, {site.affiliation}.
          </p>
        </div>
        <div>
          <h2>Pages</h2>
          <ul>
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Elsewhere</h2>
          <ul>
            {links.map((l) => (
              <li key={l.url}>
                <a href={l.url} target="_blank" rel="noopener noreferrer">
                  {l.short}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container footer__base">© {site.name}</div>
    </footer>
  );
}
