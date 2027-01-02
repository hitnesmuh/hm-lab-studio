import { FaqList } from "@/components/faq/faq-list";
import { getIndustries } from "@/lib/content/industries";
import Link from "next/link";
import type { Metadata } from "next";
import { Reveal } from "@/components/ui/reveal";
import { CtaBanner } from "@/components/cta-banner";
import { ButtonLink, FeatureSplit, HeroSplit, TextLink, container } from "@/components/page-sections";
import { PointerParallax } from "@/components/ui/pointer-parallax";
import Image from "next/image";
import { Chevron } from "@/components/ui/button";
import { Breadcrumbs, JsonLd } from "@/components/json-ld";
import { servicesFaq } from "@/content/faq";
import { getServices } from "@/lib/content";
import { serviceVisuals } from "@/lib/service-visuals";
import { absUrl, collectionSchema, pageMetadata } from "@/lib/seo";
import { servicesFaqEn } from "@/content/en/faq";
import { lp, type Locale } from "@/i18n/config";
import { serviceVisualAlt } from "@/views/service-detail";

const copy = {
  id: {
    metaTitle: "Layanan UI/UX, Web & Aplikasi Mobile",
    description:
      "Jasa UI/UX design, pembuatan website, web app, dan aplikasi mobile dalam satu tim. Lihat lingkup, estimasi durasi, dan cara kerja setiap layanan.",
    crumb: "Layanan",
    collection: "Layanan HITS Digital Studio",
    heroTitle: "Layanan UI/UX, Website, Web App &",
    heroHighlight: "Mobile Development",
    heroBody: "Empat layanan, satu tim yang sama dari riset sampai rilis. Tanpa repot mengoordinasikan banyak vendor.",
    primary: "Konsultasikan Proyek",
    estimate: "Hitung Estimasi Biaya",
    pick: "Pilih layanan",
    learn: (name: string) => `Pelajari ${name}`,
    works: "Lihat Karya",
    faqEyebrow: "Sebelum memulai",
    faqTitle: "Pertanyaan yang",
    faqAccent: "Sering Diajukan",
    faqAll: "Lihat semua pertanyaan",
    faq: servicesFaq,
    industryTitle: "Solusi per",
    industryAccent: "Industri",
  },
  en: {
    metaTitle: "UI/UX, Web & Mobile App Services",
    description:
      "UI/UX design, website, web app, and mobile app development by one team in Bandung, Indonesia. See the scope, timeline, and way of working for each service.",
    crumb: "Services",
    collection: "HITS Digital Studio Services",
    heroTitle: "UI/UX, Website, Web App &",
    heroHighlight: "Mobile Development",
    heroBody: "Four services, one team from research to launch. No need to coordinate multiple vendors.",
    primary: "Book a Consultation",
    estimate: "Estimate Your Cost",
    pick: "Choose a service",
    learn: (name: string) => `Learn about ${name}`,
    works: "View Work",
    faqEyebrow: "Before you start",
    faqTitle: "Frequently Asked",
    faqAccent: "Questions",
    faqAll: "See all questions",
    faq: servicesFaqEn,
    industryTitle: "",
    industryAccent: "",
  },
} satisfies Record<Locale, unknown>;

export const servicesMetadata = (locale: Locale): Metadata =>
  pageMetadata({ title: copy[locale].metaTitle, description: copy[locale].description, path: "/services", locale });

const splitName = (name: string) => {
  const i = name.lastIndexOf(" ");
  return { title: name.slice(0, i), accent: name.slice(i + 1) };
};

export function ServicesView({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const services = getServices(locale);
  return (
    <>
      <Breadcrumbs locale={locale} items={[{ name: c.crumb, path: "/services" }]} />
      <JsonLd
        data={collectionSchema({
          path: lp(locale, "/services"),
          name: c.collection,
          description: c.description,
          locale,
          items: services.map((s) => ({ url: absUrl(lp(locale, `/services/${s.slug}`)), name: s.seoTitle })),
        })}
      />
      <HeroSplit
        title={c.heroTitle}
        highlight={c.heroHighlight}
        size="md"
        description={c.heroBody}
        actions={
          <>
            <ButtonLink href={lp(locale, "/contact")} size="lg" variant="accent">{c.primary}</ButtonLink>
            <ButtonLink href={lp(locale, "/estimasi")} size="lg" variant="ghost">{c.estimate}</ButtonLink>
          </>
        }
        visual={
          <ul className="grid grid-cols-2 gap-3 md:gap-4" aria-label={c.pick}>
            {services.map((s, i) => {
              const v = serviceVisuals[s.slug];
              return (
                <li key={s.slug} className={i % 2 === 1 ? "translate-y-6 md:translate-y-10" : ""}>
                  <PointerParallax className="h-full">
                    <a href={`#${s.slug}`} className="tilt group relative block h-full overflow-hidden rounded-[22px] border border-line bg-surface p-2 hover:border-ink/30">
                      <div className="relative aspect-[1042/800] overflow-hidden rounded-[16px] bg-bg">
                        {v && (
                          <>
                            <Image src={v.image} alt="" fill priority={i < 2} sizes="(min-width: 768px) 260px, 50vw" className={`object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none ${v.imageDark ? "dark:hidden" : ""}`} />
                            {v.imageDark && <Image src={v.imageDark} alt="" fill sizes="(min-width: 768px) 260px, 50vw" className="hidden object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none dark:block" />}
                          </>
                        )}
                      </div>
                      <span className="flex items-center justify-between gap-2 px-2 pb-1 pt-3 text-sm font-semibold md:text-base">
                        {s.name}
                        <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-accent text-on-accent transition-transform duration-300 group-hover:translate-x-0.5">
                          <Chevron className="size-4" />
                        </span>
                      </span>
                      <span aria-hidden="true" className="tilt-glare pointer-events-none absolute inset-0" />
                    </a>
                  </PointerParallax>
                </li>
              );
            })}
          </ul>
        }
      />

      <div className="mt-16 space-y-20 md:mt-[120px] md:space-y-[120px]">
        {services.map((s, i) => {
          const { title, accent } = splitName(s.name);
          return (
            <div key={s.slug} id={s.slug} className="scroll-mt-28">
              <FeatureSplit
                id={`${s.slug}-judul`}
                title={title}
                accent={accent}
                intro={s.problem}
                bullets={s.scope}
                image={serviceVisuals[s.slug]?.image}
                imageDark={serviceVisuals[s.slug]?.imageDark}
                imageAlt={serviceVisualAlt(s.slug, locale)}
                placeholder={`[TBD: foto ${s.name}]`}
                reverse={i % 2 === 1}
                actions={
                  <>
                    <ButtonLink href={lp(locale, `/services/${s.slug}`)}>{c.learn(s.name)}</ButtonLink>
                    <ButtonLink href={lp(locale, "/works")} variant="ghost">{c.works}</ButtonLink>
                  </>
                }
              />
            </div>
          );
        })}
      </div>

      <section aria-labelledby="faq" className={`${container} mt-24 md:mt-[120px]`}>
        <Reveal>
          <p className="eyebrow">{c.faqEyebrow}</p>
          <h2 id="faq" className="display mt-3 text-3xl font-bold md:text-5xl">
            {c.faqTitle} <span className="text-muted">{c.faqAccent}</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="mt-8">
          <FaqList items={c.faq} />
        </Reveal>
        <div className="mt-8">
          <TextLink href={lp(locale, "/faq")}>{c.faqAll}</TextLink>
        </div>
      </section>

      {/* Halaman industri baru tersedia dalam Bahasa Indonesia. */}
      {locale === "id" && (
      <nav aria-labelledby="per-industri" className={`${container} mt-24 md:mt-[120px]`}>
        <h2 id="per-industri" className="display text-3xl font-bold md:text-5xl">
          {c.industryTitle} <span className="text-muted">{c.industryAccent}</span>
        </h2>
        <ul className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {getIndustries().map((ind) => (
            <li key={ind.slug}>
              <Link href={`/industri/${ind.slug}`} className="group flex h-full flex-col gap-1 rounded-[20px] bg-surface p-6">
                <span className="font-semibold group-hover:underline">{ind.name}</span>
                <span className="text-sm text-muted">{ind.seoTitle}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      )}

      <div className="mt-24 md:mt-[120px]">
        <CtaBanner locale={locale} />
      </div>
    </>
  );
}
