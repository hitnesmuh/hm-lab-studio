// Lapisan data: komponen hanya memanggil fungsi ini, sehingga sumber
// (file di repo sekarang, headless CMS nanti) bisa diganti tanpa mengubah UI.
import { services } from "@/content/services";
import { caseStudies } from "@/content/case-studies";
import { caseStudyGalleries } from "@/content/case-study-galleries";
import { servicesEn } from "@/content/en/services";
import { caseStudiesEn } from "@/content/en/case-studies";
import type { Locale } from "@/i18n/config";
import type { CaseStudy, Service, ServiceSlug } from "./types";

// English: teks layanan diganti utuh; studi kasus baru judul & industri (isi detail tahap 2).
const servicesByLocale: Record<Locale, Service[]> = {
  id: services,
  en: services.map((s) => ({ ...s, ...servicesEn[s.slug] })),
};
const caseStudiesByLocale: Record<Locale, CaseStudy[]> = {
  id: caseStudies,
  en: caseStudies.map((c) => ({ ...c, ...caseStudiesEn[c.slug] })),
};

export const getServices = (locale: Locale = "id") => servicesByLocale[locale];
export const getService = (slug: string, locale: Locale = "id") => getServices(locale).find((s) => s.slug === slug);
export const getCaseStudies = (locale: Locale = "id") => caseStudiesByLocale[locale];
export const getCaseStudy = (slug: string, locale: Locale = "id") => getCaseStudies(locale).find((c) => c.slug === slug);
export const getCaseStudiesByService = (slug: ServiceSlug, locale: Locale = "id") =>
  getCaseStudies(locale).filter((c) => c.services.includes(slug));

export const getCaseStudyGallery = (slug: string) => caseStudyGalleries[slug] ?? [];

export * from "./types";
