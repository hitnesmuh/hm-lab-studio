import type { Metadata } from "next";
import { Reveal } from "@/components/ui/reveal";
import { notFound } from "next/navigation";
import { getCaseStudies, getCaseStudiesByService, getService, getServices } from "@/lib/content";
import { ButtonLink, HeroSplit, ProjectCard, TextLink, TiltFrame, TwoTone, container } from "@/components/page-sections";
import Link from "next/link";
import { serviceVisuals } from "@/lib/service-visuals";
import Image from "next/image";
import { CtaBanner } from "@/components/cta-banner";
import { Breadcrumbs, JsonLd } from "@/components/json-ld";
import { pageMetadata, serviceSchema } from "@/lib/seo";
import { lp, type Locale } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import type { ServiceSlug } from "@/lib/content";

const altEn: Record<ServiceSlug, string> = {
  "ui-ux-design": "A team sketching wireframes on paper",
  "website-development": "Illustration of a browser window with a website layout: navigation, hero, and feature cards",
  "web-app-development": "Illustration of a web app dashboard with summary cards, a line chart, a bar chart, and a data table",
  "mobile-development": "Illustration of three mobile app screens: home, detail, and statistics",
};

/** Teks alternatif gambar layanan sesuai bahasa. */
export const serviceVisualAlt = (slug: ServiceSlug, locale: Locale) =>
  locale === "en" ? altEn[slug] : serviceVisuals[slug]?.alt;

const copy = {
  id: {
    crumb: "Layanan",
    primary: "Konsultasikan Proyek",
    scopeBtn: "Lihat Lingkup",
    problem: "Masalah yang kami selesaikan",
    scope: "Lingkup",
    deliverable: "Deliverable",
    relatedTitle: "Karya",
    relatedAccent: "Terkait",
    relatedAll: "Lihat semua studi kasus di portofolio",
    othersTitle: "Layanan",
    othersAccent: "Lainnya",
    cta: (name: string) => `Butuh ${name}? Mari bahas kebutuhan Anda.`,
    wa: (name: string) => `Halo HITS Digital Studio, saya ingin konsultasi ${name}.`,
  },
  en: {
    crumb: "Services",
    primary: "Book a Consultation",
    scopeBtn: "See the Scope",
    problem: "The problem we solve",
    scope: "Scope",
    deliverable: "Deliverables",
    relatedTitle: "Related",
    relatedAccent: "Work",
    relatedAll: "See all case studies in our portfolio",
    othersTitle: "Other",
    othersAccent: "Services",
    cta: (name: string) => `Need ${name}? Let's talk about what you need.`,
    wa: (name: string) => `Hello HITS Digital Studio, I would like to discuss ${name}.`,
  },
} satisfies Record<Locale, unknown>;

export const serviceStaticParams = () => getServices().map((s) => ({ slug: s.slug }));

export function serviceMetadata(slug: string, locale: Locale): Metadata {
  const s = getService(slug, locale);
  if (!s) return {};
  // Gambar OG khusus layanan (opengraph-image) baru berbahasa Indonesia; /en memakai gambar default.
  return pageMetadata({ title: s.seoTitle, description: s.seoDescription, path: `/services/${s.slug}`, ownImage: locale === "id", locale });
}

export function ServiceDetailView({ slug, locale }: { slug: string; locale: Locale }) {
  const s = getService(slug, locale);
  if (!s) notFound();
  const c = copy[locale];
  const card = ui[locale].card;
  const byService = getCaseStudiesByService(s.slug, locale);
  const related = byService.filter((x) => x.cover).slice(0, 3);
  const others = getServices(locale).filter((x) => x.slug !== s.slug);
  // Panggung hero: studi kasus layanan ini dulu, lalu karya lain sebagai pelengkap.
  const pool = [...byService, ...getCaseStudies(locale)].filter((x, i, a) => x.cover && a.indexOf(x) === i);
  const [main] = pool;
  const visual = serviceVisuals[s.slug];
  const words = s.seoTitle.split(" ");
  const highlight = words.slice(-1)[0];
  const title = words.slice(0, -1).join(" ");

  return (
    <>
      <Breadcrumbs locale={locale} items={[{ name: c.crumb, path: "/services" }, { name: s.name, path: `/services/${s.slug}` }]} />
      {/* Entitas Service (JSON-LD) dideklarasikan sekali, di halaman Bahasa Indonesia. */}
      {locale === "id" && <JsonLd data={serviceSchema(s, byService)} />}
      <HeroSplit
        title={title}
        highlight={highlight}
        description={s.summary}
        actions={
          <>
            <ButtonLink href={lp(locale, "/contact")} size="lg" variant="accent">{c.primary}</ButtonLink>
            <ButtonLink href="#lingkup" size="lg" variant="ghost">{c.scopeBtn}</ButtonLink>
          </>
        }
        visual={
          <div className="relative mx-auto max-w-[560px] pb-16 md:pb-10">
            {visual && (
              <TiltFrame>
                <div className="relative aspect-[1042/800] bg-bg">
                  <Image src={visual.image} alt={serviceVisualAlt(s.slug, locale)} fill priority sizes="(min-width: 768px) 560px, 110vw" className={`object-cover ${visual.imageDark ? "dark:hidden" : ""}`} />
                  {visual.imageDark && <Image src={visual.imageDark} alt={serviceVisualAlt(s.slug, locale)} fill priority sizes="(min-width: 768px) 560px, 110vw" className="hidden object-cover dark:block" />}
                </div>
              </TiltFrame>
            )}
            {main && (
              <div className="layer absolute -bottom-2 -left-3 w-[58%] [--depth:-30px] md:-left-12">
                <Link href={lp(locale, `/works/${main.slug}`)} hrefLang={locale === "en" ? "id" : undefined} className="float group block overflow-hidden rounded-2xl border border-line bg-bg shadow-2xl">
                  <Image src={main.cover!} alt={card.shot(main.title, main.client)} width={1200} height={780} sizes="320px" className="block h-auto w-full" />
                  <span className="block px-3 py-2 text-xs md:text-sm">
                    <span className="text-muted">{card.caseStudy}: </span>
                    <span className="font-semibold group-hover:underline">{main.title}</span>
                  </span>
                </Link>
              </div>
            )}
          </div>
        }
      />

      <div className={`${container} mt-16 grid gap-5 md:mt-[120px] md:grid-cols-3`}>
        {[
          { id: "masalah", title: c.problem, body: <p>{s.problem}</p> },
          { id: "lingkup", title: c.scope, body: <ul className="list-disc space-y-1 pl-5">{s.scope.map((x) => <li key={x}>{x}</li>)}</ul> },
          { id: "deliverable", title: c.deliverable, body: <ul className="list-disc space-y-1 pl-5">{s.deliverables.map((x) => <li key={x}>{x}</li>)}</ul> },
        ].map((b, i) => (
          <Reveal
            as="section"
            key={b.id}
            delay={i * 0.12}
            aria-labelledby={b.id}
            className="rounded-[20px] border border-transparent bg-surface p-6 transition-colors hover:border-line"
          >
            <span className="display text-sm font-bold text-muted">{String(i + 1).padStart(2, "0")}</span>
            <h2 id={b.id} className="mt-3 text-lg font-semibold">{b.title}</h2>
            <div className="mt-3 text-muted">{b.body}</div>
          </Reveal>
        ))}
      </div>

      {related.length > 0 && (
        <section aria-labelledby="terkait" className={`${container} mt-24 md:mt-[120px]`}>
          <Reveal>
            <h2 id="terkait" className="display text-3xl font-bold md:text-5xl md:leading-[1.5]">
              <TwoTone title={c.relatedTitle} accent={c.relatedAccent} />
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {related.map((x, i) => (
              <Reveal key={x.slug} delay={i * 0.1}>
                <ProjectCard study={x} locale={locale} />
              </Reveal>
            ))}
          </div>
          <div className="mt-8">
            <TextLink href={lp(locale, "/works")}>{c.relatedAll}</TextLink>
          </div>
        </section>
      )}

      <nav aria-labelledby="layanan-lain" className={`${container} mt-24 md:mt-[120px]`}>
        <h2 id="layanan-lain" className="display text-2xl font-bold md:text-4xl">
          <TwoTone title={c.othersTitle} accent={c.othersAccent} />
        </h2>
        <ul className="mt-6 grid gap-3 md:grid-cols-3">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={lp(locale, `/services/${o.slug}`)} className="group flex h-full flex-col gap-1 rounded-[20px] border border-transparent bg-surface p-6 transition-colors hover:border-line">
                <span className="font-semibold group-hover:underline">{o.seoTitle}</span>
                <span className="text-sm text-muted">{o.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-24 md:mt-[120px]">
        <CtaBanner
          locale={locale}
          title={c.cta(s.name)}
          href={`/contact?layanan=${s.slug}#form-inquiry`}
          whatsappText={c.wa(s.name)}
        />
      </div>
    </>
  );
}
