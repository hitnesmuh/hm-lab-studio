import type { Metadata } from "next";
import { getCaseStudies, getServices } from "@/lib/content";
import { WorksGrid } from "./works-grid";

export const metadata: Metadata = {
  title: "Portofolio & Studi Kasus",
  description: "Lihat bagaimana kami membantu klien merancang dan membangun produk digital.",
  alternates: { canonical: "/works" },
};

export default function WorksPage() {
  return (
    <section className="mx-auto max-w-[1200px] px-4 pt-12 md:px-8 md:pt-20">
      <p className="eyebrow">Karya</p>
      <h1 className="display mt-4 text-[clamp(2.25rem,6vw,4.5rem)] font-bold">Portofolio & studi kasus</h1>
      <p className="mt-8 max-w-2xl text-lg text-muted">Karya yang kami banggakan.</p>
      <WorksGrid
        studies={getCaseStudies()}
        filters={getServices().map((s) => ({ slug: s.slug, label: s.shortName }))}
      />
    </section>
  );
}
