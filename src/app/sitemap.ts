import type { MetadataRoute } from "next";
import { getCaseStudies, getServices } from "@/lib/content";
import { getIndustries } from "@/lib/content/industries";
import { absUrl } from "@/lib/seo";

/** Tanggal pembaruan konten terakhir. Perbarui saat copy/karya berubah agar lastmod tetap jujur. */
const CONTENT_UPDATED = new Date("2026-12-23");

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/works", priority: 0.9, changeFrequency: "weekly" },
    { path: "/about", priority: 0.7, changeFrequency: "yearly" },
    { path: "/contact", priority: 0.7, changeFrequency: "yearly" },
    { path: "/faq", priority: 0.6, changeFrequency: "monthly" },
  ];
  return [
    ...pages.map((p) => ({ url: absUrl(p.path), lastModified: CONTENT_UPDATED, changeFrequency: p.changeFrequency, priority: p.priority })),
    ...getServices().map((s) => ({
      url: absUrl(`/services/${s.slug}`),
      lastModified: CONTENT_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...getIndustries().map((i) => ({
      url: absUrl(`/industri/${i.slug}`),
      lastModified: CONTENT_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...getCaseStudies().map((c) => ({
      url: absUrl(`/works/${c.slug}`),
      lastModified: CONTENT_UPDATED,
      changeFrequency: "yearly" as const,
      priority: 0.6,
      ...(c.cover && { images: [absUrl(c.cover)] }),
    })),
  ];
}
