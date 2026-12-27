import { getInsight, getInsights } from "@/lib/content/insights";
import { ogSize, renderOg } from "@/lib/og";

export const alt = "Insight HITS Digital Studio";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getInsights().map((a) => ({ slug: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getInsight(slug);
  return renderOg({ eyebrow: a ? `Insight · ${a.category}` : "Insight", title: a ? a.title : "HITS Digital Studio" });
}
