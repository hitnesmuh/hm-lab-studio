import { getInsight, getInsights } from "@/lib/content/insights";
import { ogSize, renderOg } from "@/lib/og";

export const alt = "HITS Digital Studio Insights";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getInsights().map((a) => ({ slug: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getInsight(slug, "en");
  return renderOg({ eyebrow: a ? `Insights · ${a.category}` : "Insights", title: a ? a.title : "HITS Digital Studio" });
}
