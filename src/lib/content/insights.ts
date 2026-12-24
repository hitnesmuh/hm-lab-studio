import { insights, type Insight, type InsightBlock } from "@/content/insights";

/** Terbaru di atas. */
export const getInsights = () => [...insights].sort((a, b) => b.published.localeCompare(a.published));
export const getInsight = (slug: string) => insights.find((i) => i.slug === slug);

const blockText = (b: InsightBlock) => (b.type === "p" ? b.text : b.items.join(" "));

/** Perkiraan waktu baca (200 kata/menit, minimal 1 menit). */
export function readingMinutes(a: Insight) {
  const text = [a.intro, ...a.sections.flatMap((s) => [s.heading, ...s.blocks.map(blockText)])].join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 200));
}

/** Tanggal Indonesia, mis. "23 Desember 2026". */
export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" }).format(new Date(iso));

export type { Insight, InsightBlock };
