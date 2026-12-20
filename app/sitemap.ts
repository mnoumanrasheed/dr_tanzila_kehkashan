import type { MetadataRoute } from "next";
import { nav, site } from "@/data/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.url) return [];
  return ["", ...nav.map((n) => n.href)].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly" as const,
    priority: path ? 0.7 : 1,
  }));
}
