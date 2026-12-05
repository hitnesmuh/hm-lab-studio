import type { Metadata } from "next";
import { getCaseStudies, projectCategories } from "@/lib/content";
import { PageBanner, container } from "@/components/page-sections";
import { CtaBanner } from "@/components/cta-banner";
import { WorksGrid } from "./works-grid";
import { Breadcrumbs } from "@/components/json-ld";

export const metadata: Metadata = {
  title: "Portofolio & Studi Kasus",
  description: "12 studi kasus 2023–2026: website, web app, sistem informasi, e-commerce, dan aplikasi mobile untuk korporasi, instansi, dan UMKM di Indonesia.",
  alternates: { canonical: "/works" },
};

export default function WorksPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Karya", path: "/works" }]} />
      <PageBanner
        title="Portofolio &"
        accent="Studi Kasus"
        description="Pilihan proyek periode 2023–2026 yang menampilkan keahlian dan hasil kerja kami."
      />
      <div className={`${container} mt-10 md:mt-20`}>
        <WorksGrid
          studies={getCaseStudies()}
          categories={[...projectCategories]}
        />
      </div>
      <div className="mt-24 md:mt-[120px]">
        <CtaBanner />
      </div>
    </>
  );
}
