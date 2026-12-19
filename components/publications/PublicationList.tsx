import type { Publication } from "@/data/profile";
import { ArrowUpRight } from "@/components/ui/Icons";

export function PublicationList({ items }: { items: Publication[] }) {
  return (
    <ul className="pubs">
      {items.map((p) => (
        <li key={p.id} className="pub">
          <span className="pub__y">{p.year}</span>
          <div>
            <h3>{p.title}</h3>
            <p>
              {p.kind === "article" ? "Article" : "Conference"} · {p.venue}
            </p>
          </div>
          {p.doi ? (
            <a
              className="pub__doi"
              href={`https://doi.org/${p.doi}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open DOI for ${p.title}`}
            >
              DOI <ArrowUpRight width={14} height={14} />
            </a>
          ) : (
            <span className="pub__none">Faculty list</span>
          )}
        </li>
      ))}
    </ul>
  );
}
