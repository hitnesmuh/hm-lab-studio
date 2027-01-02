import type { Metadata } from "next";
import { getCaseStudies, projectCategories } from "@/lib/content";
import { ButtonLink, HeroDark, container } from "@/components/page-sections";
import { CtaBanner } from "@/components/cta-banner";
import { WorksGrid } from "@/app/works/works-grid";
import { lp, type Locale } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { Breadcrumbs, JsonLd } from "@/components/json-ld";
import { absUrl, caseStudyId, collectionSchema, pageMetadata } from "@/lib/seo";

const n = getCaseStudies().length;
const copy = {
  id: {
    metaTitle: "Portofolio Website & Aplikasi",
    description: `${n} studi kasus: website, web app, sistem informasi, e-commerce, dan aplikasi mobile untuk korporasi, instansi, dan UMKM di Indonesia.`,
    crumb: "Karya",
    collection: "Portofolio & Studi Kasus HITS Digital Studio",
    heroTitle: "Portofolio &",
    heroHighlight: "Studi Kasus",
    heroBody: `${n} proyek pilihan yang menampilkan keahlian dan hasil kerja kami: website, web app, sistem informasi, e-commerce, dan aplikasi mobile.`,
    explore: "Jelajahi Karya",
    discuss: "Diskusikan Proyek",
    note: null as string | null,
  },
  en: {
    metaTitle: "Website & App Portfolio",
    description: `${n} case studies: websites, web apps, information systems, e-commerce, and mobile apps for corporations, government agencies, and small businesses in Indonesia.`,
    crumb: "Work",
    collection: "HITS Digital Studio Portfolio & Case Studies",
    heroTitle: "Portfolio &",
    heroHighlight: "Case Studies",
    heroBody: `${n} selected projects that show our expertise and results: websites, web apps, information systems, e-commerce, and mobile apps.`,
    explore: "Explore Our Work",
    discuss: "Discuss a Project",
    note: "Full case study pages are currently available in Bahasa Indonesia.",
  },
} satisfies Record<Locale, unknown>;

export const worksMetadata = (locale: Locale): Metadata =>
  pageMetadata({ title: copy[locale].metaTitle, description: copy[locale].description, path: "/works", locale });

export function WorksView({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const studies = getCaseStudies(locale);
  const covers = studies.flatMap((c) => (c.cover ? [c.cover] : []));
  return (
    <>
      <Breadcrumbs locale={locale} items={[{ name: c.crumb, path: "/works" }]} />
      <JsonLd
        data={{
          ...collectionSchema({
            path: lp(locale, "/works"),
            name: c.collection,
            description: c.description,
            locale,
            items: studies.map((x) => ({ url: absUrl(lp(locale, `/works/${x.slug}`)), name: `${x.title} ${ui[locale].card.by} ${x.client}` })),
          }),
          hasPart: studies.map((x) => ({ "@id": caseStudyId(x) })),
        }}
      />
      <HeroDark
        title={c.heroTitle}
        highlight={c.heroHighlight}
        description={c.heroBody}
        note={c.note ?? undefined}
        actions={
          <>
            <ButtonLink href="#daftar-karya" size="lg" variant="accent">{c.explore}</ButtonLink>
            <ButtonLink href={lp(locale, "/contact")} size="lg" variant="ghost">{c.discuss}</ButtonLink>
          </>
        }
        covers={covers}
      />
      <div id="daftar-karya" className={`${container} mt-10 scroll-mt-28 md:mt-20`}>
        <WorksGrid studies={studies} categories={[...projectCategories]} locale={locale} />
      </div>
      <div className="mt-24 md:mt-[120px]">
        <CtaBanner locale={locale} />
      </div>
    </>
  );
}
