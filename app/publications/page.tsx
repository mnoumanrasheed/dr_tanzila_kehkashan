import type { Metadata } from "next";
import { Publications } from "@/components/publications/PublicationFilter";
import { PageHero } from "@/components/ui/PageHero";
import { site } from "@/data/profile";

export const metadata: Metadata = { title: "Publications", ...(site.url ? { alternates: { canonical: `${site.url}/publications` } } : {}) };

export default function Page() {
  return (
    <>
      <PageHero image="publications" title="Papers and articles" text="Journal articles and conference papers from the university faculty list." />
      <section className="section">
        <div className="container">
          <Publications />
          <p className="note">
            Years follow the university faculty list. CADSNet is listed for its 2025 conference, while a bibliographic
            record dates the proceedings to 2026. SA-NET is dated 26 August 2026 in the university record, while its
            complete citation says 2027. This is not a complete lifetime bibliography. See Google Scholar and ORCID
            for the full record.
          </p>
        </div>
      </section>
    </>
  );
}
