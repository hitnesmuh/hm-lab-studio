import type { Metadata } from "next";
import { getCaseStudies, projectCategories } from "@/lib/content";
import { ButtonLink, HeroDark, container } from "@/components/page-sections";
import { CtaBanner } from "@/components/cta-banner";
import { WorksGrid } from "./works-grid";
import { Breadcrumbs, JsonLd } from "@/components/json-ld";
import { absUrl, caseStudyId, collectionSchema, pageMetadata } from "@/lib/seo";

const description = `${getCaseStudies().length} studi kasus: website, web app, sistem informasi, e-commerce, dan aplikasi mobile untuk korporasi, instansi, dan UMKM di Indonesia.`;

export const metadata: Metadata = pageMetadata({
  title: "Portofolio Website & Aplikasi",
  description,
  path: "/works",
});

export default function WorksPage() {
  const studies = getCaseStudies();
  const covers = studies.flatMap((c) => (c.cover ? [c.cover] : []));
  return (
    <>
      <Breadcrumbs items={[{ name: "Karya", path: "/works" }]} />
      <JsonLd
        data={{
          ...collectionSchema({
            path: "/works",
            name: "Portofolio & Studi Kasus HITS Digital Studio",
            description,
            items: studies.map((c) => ({ url: absUrl(`/works/${c.slug}`), name: `${c.title} oleh ${c.client}` })),
          }),
          hasPart: studies.map((c) => ({ "@id": caseStudyId(c) })),
        }}
      />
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
