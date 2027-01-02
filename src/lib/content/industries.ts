import { industries, type Industry } from "@/content/industries";
import { industriesEn } from "@/content/en/industries";
import type { Locale } from "@/i18n/config";

// English: teks diganti dengan terjemahan; slug, layanan per solusi, dan studi kasus tetap.
const byLocale: Record<Locale, Industry[]> = {
  id: industries,
  en: industries.map((i) => {
    const e = industriesEn[i.slug];
    return { ...i, ...e, solutions: i.solutions.map((s, n) => ({ ...s, ...e.solutions[n] })) };
  }),
};

export const getIndustries = (locale: Locale = "id") => byLocale[locale];
export const getIndustry = (slug: string, locale: Locale = "id") => byLocale[locale].find((i) => i.slug === slug);
