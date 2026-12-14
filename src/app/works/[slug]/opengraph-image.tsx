import { getCaseStudies, getCaseStudy } from "@/lib/content";
import { ogSize, renderOg } from "@/lib/og";

export const alt = "Studi kasus proyek oleh HITS Digital Studio";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getCaseStudies().map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  return renderOg({ eyebrow: "Studi kasus", title: c ? `${c.title} oleh ${c.client}` : "HITS Digital Studio" });
}
