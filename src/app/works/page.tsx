import type { Metadata } from "next";
import { getCaseStudies, getServices } from "@/lib/content";
import { PageBanner, container } from "@/components/page-sections";
import { CtaBanner } from "@/components/cta-banner";
import { WorksGrid } from "./works-grid";

export const metadata: Metadata = {
  title: "Portofolio & Studi Kasus",
  description: "Lihat bagaimana kami membantu klien merancang dan membangun produk digital.",
  alternates: { canonical: "/works" },
};

export default function WorksPage() {
  return (
    <>
      <PageBanner
        title="Portofolio &"
        accent="Studi Kasus"
        description="Pilihan proyek yang menampilkan keahlian dan hasil kerja kami."
      />
      <div className={`${container} mt-10 md:mt-20`}>
        <WorksGrid
          studies={getCaseStudies()}
          filters={getServices().map((s) => ({ slug: s.slug, label: s.name }))}
        />
      </div>
      <div className="mt-24 md:mt-[120px]">
        <CtaBanner />
      </div>
    </>
  );
}
