import { insights, type Insight, type InsightBlock } from "@/content/insights";
import { insightsEn } from "@/content/en/insights";
import { localeMeta, type Locale } from "@/i18n/config";

// English: teks diganti dengan terjemahan; slug, tanggal, layanan, studi kasus, dan tujuan CTA tetap.
const byLocale: Record<Locale, Insight[]> = {
  id: insights,
  en: insights.map((a) => {
    const { ctaLabel, ...e } = insightsEn[a.slug];
    return { ...a, ...e, ...(a.cta && { cta: { href: a.cta.href, label: ctaLabel ?? a.cta.label } }) };
  }),
};

/** Terbaru di atas. */
export const getInsights = (locale: Locale = "id") => [...byLocale[locale]].sort((a, b) => b.published.localeCompare(a.published));
export const getInsight = (slug: string, locale: Locale = "id") => byLocale[locale].find((i) => i.slug === slug);

const blockText = (b: InsightBlock) => (b.type === "p" ? b.text : b.items.join(" "));

/** Perkiraan waktu baca (200 kata/menit, minimal 1 menit). */
export function readingMinutes(a: Insight) {
  const text = [a.intro, ...a.sections.flatMap((s) => [s.heading, ...s.blocks.map(blockText)])].join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 200));
}

/** Tanggal panjang, mis. "23 Desember 2026" / "December 23, 2026". */
export const formatDate = (iso: string, locale: Locale = "id") =>
  new Intl.DateTimeFormat(localeMeta[locale].bcp47 === "en" ? "en-US" : "id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" }).format(new Date(iso));

export type { Insight, InsightBlock };
