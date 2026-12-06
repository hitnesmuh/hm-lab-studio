import type { Metadata } from "next";
import { getCaseStudies, projectCategories } from "@/lib/content";
import { ButtonLink, HeroDark, container } from "@/components/page-sections";
import { CtaBanner } from "@/components/cta-banner";
import { WorksGrid } from "./works-grid";
import { Breadcrumbs } from "@/components/json-ld";

export const metadata: Metadata = {
  title: "Portofolio & Studi Kasus",
  description: "12 studi kasus 2023–2026: website, web app, sistem informasi, e-commerce, dan aplikasi mobile untuk korporasi, instansi, dan UMKM di Indonesia.",
  alternates: { canonical: "/works" },
};

export default function WorksPage() {
  const studies = getCaseStudies();
  const covers = studies.flatMap((c) => (c.cover ? [c.cover] : []));
  return (
    <>
      <Breadcrumbs items={[{ name: "Karya", path: "/works" }]} />
      <HeroDark
        eyebrow={`Portofolio · ${studies.length} proyek 2023–2026`}
        title="Portofolio &"
        highlight="Studi Kasus"
        description="Pilihan proyek periode 2023–2026 yang menampilkan keahlian dan hasil kerja kami: website, web app, sistem informasi, e-commerce, dan aplikasi mobile."
        actions={
          <>
            <ButtonLink href="#daftar-karya" size="lg" variant="accent">Jelajahi Karya</ButtonLink>
            <ButtonLink href="/contact" size="lg" variant="ghost">Diskusikan Proyek</ButtonLink>
          </>
        }
        covers={covers}
      />
      <div id="daftar-karya" className={`${container} mt-10 scroll-mt-28 md:mt-20`}>
        <WorksGrid
          studies={studies}
          categories={[...projectCategories]}
        />
      </div>
      <div className="mt-24 md:mt-[120px]">
        <CtaBanner />
      </div>
    </>
  );
}
