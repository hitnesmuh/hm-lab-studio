import type { MetadataRoute } from "next";
import { getCaseStudies, getServices } from "@/lib/content";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/services", "/works", "/contact"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, priority: p === "" ? 1 : 0.8 })),
    ...getServices().map((s) => ({ url: `${site.url}/services/${s.slug}`, priority: 0.8 })),
    ...getCaseStudies().map((c) => ({ url: `${site.url}/works/${c.slug}`, priority: 0.6 })),
  ];
}
