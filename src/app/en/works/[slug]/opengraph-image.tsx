import { getCaseStudies, getCaseStudy } from "@/lib/content";
import { ogSize, renderOg } from "@/lib/og";
import { caseStudyName } from "@/lib/seo";

export const alt = "Project case study by HITS Digital Studio";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getCaseStudies().map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCaseStudy(slug, "en");
  return renderOg({ eyebrow: "Case study", title: c ? caseStudyName(c, "en") : "HITS Digital Studio" });
}
