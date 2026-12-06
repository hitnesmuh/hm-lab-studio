import type { Metadata } from "next";
import { getCaseStudies, projectCategories } from "@/lib/content";
import { ButtonLink, Hero3D, HeroStage, container } from "@/components/page-sections";
import Image from "next/image";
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
  // Berbeda dari Home (yang memakai 3 cover pertama) agar panggung tiap halaman bervariasi.
  const withCover = studies.filter((c) => c.cover);
  const [main, left, right] = [withCover[2], withCover[5], withCover[8]];
  return (
    <>
      <Breadcrumbs items={[{ name: "Karya", path: "/works" }]} />
      <Hero3D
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
        stage={
          main && (
            <HeroStage
              left={left?.cover}
              right={right?.cover}
              href={`/works/${main.slug}`}
              caption={
                <>
                  Unggulan: <span className="font-semibold text-ink group-hover:underline">{main.title} — {main.client}</span>
                </>
              }
              screen={<Image src={main.cover!} alt={`Tampilan ${main.title} oleh ${main.client}`} fill priority sizes="(min-width: 768px) 700px, 110vw" className="object-cover" />}
            />
          )
        }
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
