// Helper SEO (HM-SEO / HM-FE): metadata per halaman + entitas JSON-LD dengan @id konsisten.
import type { Metadata } from "next";
import type { CaseStudy, Service } from "@/lib/content";
import { getService } from "@/lib/content";
import { site } from "@/lib/site";
import { hasEnglish, localeMeta, lp, stripLocale, type Locale } from "@/i18n/config";

export const baseUrl = site.url.replace(/\/$/, "");
export const absUrl = (path: string) => (path === "/" ? baseUrl : `${baseUrl}${path}`);

/** @id entitas global: dirujuk dari Service, CreativeWork, dan WebSite. */
export const ORG_ID = `${baseUrl}/#organization`;
export const WEBSITE_ID = `${baseUrl}/#website`;

const BRAND_SUFFIX = ` — ${site.name}`;
export const TITLE_MAX = 60;

/** openGraph ditimpa utuh oleh segmen anak (shallow merge), jadi field dasar diulang di sini. */
export const ogBase = { type: "website", locale: "id_ID", siteName: site.name } as const;

/**
 * Gambar OG default (app/opengraph-image.tsx). Saat halaman menimpa `openGraph`, gambar file dari
 * segmen induk ikut hilang, jadi dicantumkan eksplisit. Segmen yang punya opengraph-image sendiri
 * (services/[slug], works/[slug]) memanggil dengan `ownImage: true` agar gambarnya tidak tertimpa.
 */
const defaultImage = { url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name} — Software House di Bandung` };

/** hreflang untuk path (tanpa awalan bahasa) yang punya versi English; kosong bila hanya Indonesia. */
export function languageAlternates(path: string): Record<string, string> | undefined {
  const base = stripLocale(path);
  if (!hasEnglish(base)) return undefined;
  return { id: base, en: lp("en", base), "x-default": base };
}

/**
 * Metadata standar halaman: canonical + og:url selalu sama dengan path kanonis.
 * `path` ditulis tanpa awalan bahasa; untuk `locale: "en"` awalan /en ditambahkan otomatis.
 */
export function pageMetadata({
  title,
  description,
  path,
  ownImage = false,
  locale = "id",
}: {
  title: Metadata["title"];
  description: string;
  path: string;
  ownImage?: boolean;
  locale?: Locale;
}): Metadata {
  const images = ownImage ? {} : { images: [defaultImage] };
  const url = lp(locale, path);
  const languages = languageAlternates(path);
  const og = { ...ogBase, locale: localeMeta[locale].og, ...(languages && { alternateLocale: [localeMeta[locale === "id" ? "en" : "id"].og] }) };
  return {
    title,
    description,
    alternates: { canonical: url, ...(languages && { languages }) },
    openGraph: { ...og, url, ...images },
    twitter: { card: "summary_large_image", ...images },
  };
}

/* ------------------------------------------------------------------ */
/* Studi kasus: judul & deskripsi unik dalam batas panjang SERP.        */
/* ------------------------------------------------------------------ */

const serviceNames = (c: CaseStudy, locale: Locale = "id") => c.services.map((s) => getService(s, locale)?.name ?? s);

const csWords = {
  id: { by: "oleh", label: "Studi Kasus", study: "Studi kasus" },
  en: { by: "for", label: "Case Study", study: "Case study" },
} as const satisfies Record<Locale, unknown>;

/** "Judul oleh Klien" / "Title for Client" (English: karya dibuat untuk klien). */
export const caseStudyName = (c: CaseStudy, locale: Locale = "id") => `${c.title} ${csWords[locale].by} ${c.client}`;

/** Judul ≤ 60 karakter (termasuk brand); brand dilepas hanya bila nama proyek terlalu panjang. */
export function caseStudyTitle(c: CaseStudy, locale: Locale = "id"): Metadata["title"] {
  const base = caseStudyName(c, locale);
  const withLabel = `${base} — ${csWords[locale].label}`;
  if ((withLabel + BRAND_SUFFIX).length <= TITLE_MAX) return withLabel;
  if ((base + BRAND_SUFFIX).length <= TITLE_MAX) return base;
  if (withLabel.length <= TITLE_MAX) return { absolute: withLabel };
  return { absolute: base.slice(0, TITLE_MAX) };
}

/** Deskripsi 120–160 karakter: ringkasan proyek, dilengkapi fakta proyek bila terlalu pendek. */
export function caseStudyDescription(c: CaseStudy, locale: Locale = "id"): string {
  const summary = c.summary.trim();
  const w = csWords[locale];
  if (summary.length >= 120 && summary.length <= 160) return summary;
  if (summary.length > 160) return `${summary.slice(0, 157).replace(/\s+\S*$/, "")}…`;
  const names = serviceNames(c, locale);
  const year = c.year && !c.year.includes("[TBD") ? `, ${c.year}` : "";
  const candidates = [
    `${summary} ${w.study} ${names.join(" & ")} ${locale === "en" ? "by" : "oleh"} ${site.name}${year}.`,
    `${summary} ${w.study} ${names.join(" & ")} ${locale === "en" ? "by" : "oleh"} ${site.name}.`,
    `${summary} ${w.study} ${names.join(" & ")}${year}.`,
    `${summary} ${w.study} ${c.industry}${year}.`,
    `${summary} ${w.study} ${locale === "en" ? "by" : "oleh"} ${site.name}.`,
  ];
  return candidates.find((d) => d.length >= 120 && d.length <= 160) ?? candidates.find((d) => d.length <= 160) ?? summary;
}

/* ------------------------------------------------------------------ */
/* JSON-LD                                                              */
/* ------------------------------------------------------------------ */

export const serviceId = (s: Pick<Service, "slug">) => `${absUrl(`/services/${s.slug}`)}#service`;
export const caseStudyId = (c: Pick<CaseStudy, "slug">) => `${absUrl(`/works/${c.slug}`)}#creativework`;

export function organizationSchema(services: Service[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: site.name,
    alternateName: "HITS",
    url: baseUrl,
    logo: { "@type": "ImageObject", url: absUrl("/logo.png"), width: 512, height: 512 },
    image: absUrl("/opengraph-image"),
    description: site.description,
    slogan: site.tagline,
    foundingDate: "2020-05-03",
    foundingLocation: { "@type": "Place", name: "Bandung, Jawa Barat, Indonesia" },
    email: site.email,
    telephone: "+6285111587733",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bandung",
      addressRegion: "Jawa Barat",
      addressCountry: "ID",
    },
    areaServed: { "@type": "Country", name: "Indonesia" },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: site.email,
      telephone: "+6285111587733",
      url: absUrl("/contact"),
      areaServed: "ID",
      availableLanguage: ["id", "en"],
    },
    knowsAbout: ["UI/UX Design", "Website Development", "Web App Development", "Mobile App Development"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Layanan HITS Digital Studio",
      itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@id": serviceId(s) } })),
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: site.name,
    url: baseUrl,
    inLanguage: ["id-ID", "en"],
    publisher: { "@id": ORG_ID },
  };
}

export function serviceSchema(s: Service, works: CaseStudy[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": serviceId(s),
    name: s.seoTitle,
    serviceType: s.name,
    description: s.seoDescription,
    url: absUrl(`/services/${s.slug}`),
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "Indonesia" },
    availableChannel: { "@type": "ServiceChannel", serviceUrl: absUrl("/contact") },
    ...(works.length > 0 && { subjectOf: works.map((c) => ({ "@id": caseStudyId(c) })) }),
  };
}

export function caseStudySchema(c: CaseStudy, locale: Locale = "id") {
  const year = c.year && /^\d{4}$/.test(c.year) ? c.year : undefined;
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": locale === "id" ? caseStudyId(c) : `${absUrl(lp(locale, `/works/${c.slug}`))}#creativework`,
    name: caseStudyName(c, locale),
    headline: caseStudyName(c, locale),
    description: caseStudyDescription(c, locale),
    url: absUrl(lp(locale, `/works/${c.slug}`)),
    ...(c.cover && { image: absUrl(c.cover) }),
    inLanguage: localeMeta[locale].bcp47,
    ...(year && { dateCreated: year }),
    genre: c.categories.join(", "),
    keywords: [...c.categories, c.industry, ...serviceNames(c, locale)].join(", "),
    creator: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    about: c.services.map((s) => ({ "@id": serviceId({ slug: s }) })),
    isPartOf: { "@id": `${absUrl(lp(locale, "/works"))}#collection` },
  };
}

/** CollectionPage + ItemList untuk halaman daftar (/works, /services). */
export function collectionSchema({ path, name, description, items, locale = "id" }: { path: string; name: string; description: string; items: { url: string; name: string }[]; locale?: Locale }) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${absUrl(path)}#collection`,
    name,
    description,
    url: absUrl(path),
    inLanguage: localeMeta[locale].bcp47,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, url: it.url, name: it.name })),
    },
  };
}

/** BlogPosting untuk artikel /insights/[slug]; penulis & penerbit = organisasi (tanpa nama orang). */
export function articleSchema(a: { slug: string; title: string; description: string; published: string; updated?: string; category: string }, locale: Locale = "id") {
  const url = absUrl(lp(locale, `/insights/${a.slug}`));
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: a.title,
    description: a.description,
    url,
    mainEntityOfPage: url,
    image: absUrl("/opengraph-image"),
    inLanguage: localeMeta[locale].bcp47,
    datePublished: a.published,
    dateModified: a.updated ?? a.published,
    articleSection: a.category,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": `${absUrl(lp(locale, "/insights"))}#collection` },
  };
}

/** Service lokal untuk landing /bandung: areaServed kota Bandung. */
export function localServiceSchema({ path, name, description }: { path: string; name: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absUrl(path)}#service`,
    name,
    description,
    url: absUrl(path),
    serviceType: "Pembuatan website, web app, dan aplikasi mobile",
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "City", name: "Bandung" },
    availableChannel: { "@type": "ServiceChannel", serviceUrl: absUrl("/contact") },
  };
}
