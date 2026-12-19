import type { Metadata } from "next";
import { Publications } from "@/components/publications/PublicationFilter";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = { title: "Publications" };

export default function Page() {
  return (
    <>
      <PageHero image="publications" title="Papers and articles" text="Journal articles and conference papers from the university faculty list." />
      <section className="section">
        <div className="container">
          <Publications />
          <p className="note">
            Dates follow the university faculty list; the publisher’s year may differ for some entries. This is not a
            complete lifetime bibliography — see Google Scholar and ORCID for the full record.
          </p>
        </div>
      </section>
    </>
  );
}
