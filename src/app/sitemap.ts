import type { MetadataRoute } from "next";
import { getCaseStudies, getServices } from "@/lib/content";
import { getIndustries } from "@/lib/content/industries";
import { getInsights } from "@/lib/content/insights";
import { absUrl, languageAlternates } from "@/lib/seo";
import { lp } from "@/i18n/config";

/** Tanggal pembaruan konten terakhir. Perbarui saat copy/karya berubah agar lastmod tetap jujur. */
const CONTENT_UPDATED = new Date("2027-01-02");

/** hreflang (xhtml:link) untuk halaman yang punya versi English; path tanpa awalan bahasa. */
const alternates = (path: string) => {
  const languages = languageAlternates(path);
  return languages ? { alternates: { languages: Object.fromEntries(Object.entries(languages).map(([k, v]) => [k, absUrl(v)])) } } : {};
};

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/works", priority: 0.9, changeFrequency: "weekly" },
    { path: "/about", priority: 0.7, changeFrequency: "yearly" },
    { path: "/contact", priority: 0.7, changeFrequency: "yearly" },
    { path: "/faq", priority: 0.6, changeFrequency: "monthly" },
    { path: "/estimasi", priority: 0.8, changeFrequency: "monthly" },
    { path: "/bandung", priority: 0.9, changeFrequency: "monthly" },
    { path: "/insights", priority: 0.7, changeFrequency: "weekly" },
  ];
  const services = getServices().map((s) => ({ path: `/services/${s.slug}`, priority: 0.9, changeFrequency: "monthly" as const }));
  // Setiap halaman yang punya versi English muncul dua kali (ID & EN), masing-masing dengan hreflang lengkap.
  const english = [...pages, ...services].filter((p) => lp("en", p.path) !== p.path);
  return [
    ...[...pages, ...services].map((p) => ({ url: absUrl(p.path), lastModified: CONTENT_UPDATED, changeFrequency: p.changeFrequency, priority: p.priority, ...alternates(p.path) })),
    ...english.map((p) => ({ url: absUrl(lp("en", p.path)), lastModified: CONTENT_UPDATED, changeFrequency: p.changeFrequency, priority: Math.round(p.priority * 0.8 * 10) / 10, ...alternates(p.path) })),
    ...getIndustries().flatMap((i) => {
      const path = `/industri/${i.slug}`;
      const base = { lastModified: CONTENT_UPDATED, changeFrequency: "monthly" as const, ...alternates(path) };
      return [{ url: absUrl(path), priority: 0.8, ...base }, { url: absUrl(lp("en", path)), priority: 0.6, ...base }];
    }),
    // Artikel & studi kasus: versi ID dan EN, masing-masing dengan hreflang.
    ...getInsights().flatMap((a) => {
      const path = `/insights/${a.slug}`;
      const base = { lastModified: new Date(a.updated ?? a.published), changeFrequency: "yearly" as const, ...alternates(path) };
      return [{ url: absUrl(path), priority: 0.6, ...base }, { url: absUrl(lp("en", path)), priority: 0.5, ...base }];
    }),
    ...getCaseStudies().flatMap((c) => {
      const path = `/works/${c.slug}`;
      const base = { lastModified: CONTENT_UPDATED, changeFrequency: "yearly" as const, ...(c.cover && { images: [absUrl(c.cover)] }), ...alternates(path) };
      return [{ url: absUrl(path), priority: 0.6, ...base }, { url: absUrl(lp("en", path)), priority: 0.5, ...base }];
    }),
  ];
}
