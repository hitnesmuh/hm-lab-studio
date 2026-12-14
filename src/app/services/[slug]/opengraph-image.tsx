import { getService, getServices } from "@/lib/content";
import { ogSize, renderOg } from "@/lib/og";

export const alt = "Layanan HITS Digital Studio";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getServices().map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  return renderOg({ eyebrow: "Layanan · Bandung", title: s ? s.seoTitle : "HITS Digital Studio" });
}
