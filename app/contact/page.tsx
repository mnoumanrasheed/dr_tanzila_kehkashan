import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";
import { PageHero } from "@/components/Ui";

export const metadata: Metadata = { title: "Contact" };

export default function Page() {
  return (
    <>
      <PageHero image="contact" title="Get in touch" text="Research collaboration, student mentoring and academic enquiries." />
      <ContactSection />
    </>
  );
}
