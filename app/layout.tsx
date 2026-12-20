import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/fraunces";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Loader } from "@/components/layout/Loader";
import { Navbar } from "@/components/layout/Navbar";
import { links, site } from "@/data/profile";

export const metadata: Metadata = {
  ...(site.url ? { metadataBase: new URL(site.url) } : {}),
  title: {
    default: `${site.name} | AI Researcher & Computer Science Academic`,
    template: `%s · ${site.name}`,
  },
  description: site.subtitle,
  keywords: [
    "Tanzila Kehkashan",
    "computer vision",
    "natural language processing",
    "explainable AI",
    "medical image analysis",
    "VLCMatrix",
    "University of Lahore",
  ],
  authors: [{ name: site.name }],
  ...(site.url ? { alternates: { canonical: site.url } } : {}),
  openGraph: {
    type: "profile",
    title: `${site.name} | AI Researcher & Computer Science Academic`,
    description: site.subtitle,
    siteName: site.name,
  },
  twitter: { card: "summary_large_image", title: site.name, description: site.subtitle },
  robots: { index: Boolean(site.url), follow: Boolean(site.url) },
};

export const viewport: Viewport = {
  themeColor: "#faf9f7",
  width: "device-width",
  initialScale: 1,
};

const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(!t){t='light'}document.documentElement.dataset.theme=t}catch(e){}})()`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: site.name,
    jobTitle: site.designation ?? "Computer Science Academic",
    affiliation: { "@type": "CollegeOrUniversity", name: "University of Lahore" },
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Universiti Teknologi Malaysia" },
      { "@type": "CollegeOrUniversity", name: "University of Central Punjab" },
    ],
    knowsAbout: ["Computer vision", "Natural language processing", "Explainable AI", "Medical image analysis"],
    sameAs: links.map((l) => l.url),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a href="#content" className="skip">
          Skip to content
        </a>
        <Loader />
        <noscript>
          <style>{`.loader{display:none}`}</style>
        </noscript>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
