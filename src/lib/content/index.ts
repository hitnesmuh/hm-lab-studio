// Lapisan data: komponen hanya memanggil fungsi ini, sehingga sumber
// (file di repo sekarang, headless CMS nanti) bisa diganti tanpa mengubah UI.
import { services } from "@/content/services";
import { caseStudies } from "@/content/case-studies";
import { caseStudyGalleries } from "@/content/case-study-galleries";
import type { ServiceSlug } from "./types";

export const getServices = () => services;
export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const getCaseStudies = () => caseStudies;
export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
export const getCaseStudiesByService = (slug: ServiceSlug) =>
  caseStudies.filter((c) => c.services.includes(slug));

export const getCaseStudyGallery = (slug: string) => caseStudyGalleries[slug] ?? [];

export * from "./types";
