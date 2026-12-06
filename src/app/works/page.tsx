import type { Metadata } from "next";
import { getCaseStudies, projectCategories } from "@/lib/content";
import { ButtonLink, HeroDark, container } from "@/components/page-sections";
import { CtaBanner } from "@/components/cta-banner";
import { WorksGrid } from "./works-grid";
import { Breadcrumbs } from "@/components/json-ld";

export const metadata: Metadata = {
  title: "Portofolio & Studi Kasus",
  description: `${getCaseStudies().length} studi kasus: website, web app, sistem informasi, e-commerce, dan aplikasi mobile untuk korporasi, instansi, dan UMKM di Indonesia.`,
  alternates: { canonical: "/works" },
};

export default function WorksPage() {
  const studies = getCaseStudies();
  const covers = studies.flatMap((c) => (c.cover ? [c.cover] : []));
  return (
    <>
      <Breadcrumbs items={[{ name: "Karya", path: "/works" }]} />
      <HeroDark
        title="Portofolio &"
        highlight="Studi Kasus"
        description={`${studies.length} proyek pilihan yang menampilkan keahlian dan hasil kerja kami: website, web app, sistem informasi, e-commerce, dan aplikasi mobile.`}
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
