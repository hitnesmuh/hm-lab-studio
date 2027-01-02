import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/ui/reveal";
import { CtaBanner } from "@/components/cta-banner";
import { Breadcrumbs, JsonLd } from "@/components/json-ld";
import { ButtonLink, HeroDark, ProjectCard, TwoTone, container } from "@/components/page-sections";
import { getCaseStudy, getService } from "@/lib/content";
import { getIndustries, getIndustry } from "@/lib/content/industries";
import { absUrl, collectionSchema, pageMetadata, TITLE_MAX } from "@/lib/seo";
import { site } from "@/lib/site";
import { lp, type Locale } from "@/i18n/config";
import { ui } from "@/i18n/ui";

const copy = {
  id: {
    crumb: "Layanan",
    seeWork: "Lihat Studi Kasus",
    consult: "Konsultasikan Proyek",
    needs: ["Kebutuhan yang", "Kami Pahami"],
    build: ["Yang Kami", "Bangun"],
    cases: ["Studi", "Kasus"],
    others: ["Industri", "Lainnya"],
    ctaTitle: (name: string) => `Membangun produk digital untuk ${name.toLowerCase()}?`,
    ctaBody: (reply: string) => `Ceritakan kebutuhan Anda. Kami balas dalam ${reply} dengan langkah awal yang jelas, tanpa komitmen.`,
    wa: (name: string) => `Halo HITS Digital Studio, saya ingin konsultasi proyek di bidang ${name}.`,
  },
  en: {
    crumb: "Services",
    seeWork: "See Case Studies",
    consult: "Book a Consultation",
    needs: ["Needs We", "Understand"],
    build: ["What We", "Build"],
    cases: ["Case", "Studies"],
    others: ["Other", "Industries"],
    ctaTitle: (name: string) => `Building a digital product in ${name.toLowerCase()}?`,
    ctaBody: (reply: string) => `Tell us what you need. We'll reply within ${reply} with clear first steps, with no commitment.`,
    wa: (name: string) => `Hi HITS Digital Studio, I'd like to discuss a project in ${name}.`,
  },
} satisfies Record<Locale, unknown>;

export const industryStaticParams = () => getIndustries().map((i) => ({ slug: i.slug }));

export function industryMetadata(slug: string, locale: Locale): Metadata {
  const ind = getIndustry(slug, locale);
  if (!ind) return {};
  const branded = `${ind.seoTitle} — ${site.name}`;
  return pageMetadata({
    title: branded.length <= TITLE_MAX ? ind.seoTitle : { absolute: ind.seoTitle },
    description: ind.seoDescription,
    path: `/industri/${ind.slug}`,
    locale,
  });
}

export function IndustryView({ slug, locale }: { slug: string; locale: Locale }) {
  const ind = getIndustry(slug, locale);
  if (!ind) notFound();
  const t = copy[locale];
  const works = ind.caseStudies.flatMap((s) => getCaseStudy(s, locale) ?? []);
  const words = ind.seoTitle.split(" ");
  const others = getIndustries(locale).filter((x) => x.slug !== ind.slug);
  const path = `/industri/${ind.slug}`;

  return (
    <>
      <Breadcrumbs locale={locale} items={[{ name: t.crumb, path: "/services" }, { name: ind.name, path }]} />
      <JsonLd
        data={collectionSchema({
          path: lp(locale, path),
          name: ind.seoTitle,
          description: ind.seoDescription,
          items: works.map((c) => ({ url: absUrl(lp(locale, `/works/${c.slug}`)), name: `${c.title} — ${c.client}` })),
          locale,
        })}
      />
      <HeroDark
        covers={works.flatMap((c) => c.cover ?? [])}
        title={words.slice(0, -1).join(" ")}
        highlight={words.at(-1)}
        size="md"
        description={ind.intro}
        actions={
          <>
            <ButtonLink href="#karya" size="lg" variant="accent">{t.seeWork}</ButtonLink>
            <ButtonLink href={lp(locale, "/contact")} size="lg" variant="ghost">{t.consult}</ButtonLink>
          </>
        }
      />

      <section aria-labelledby="kebutuhan" className={`${container} mt-16 md:mt-[120px]`}>
        <Reveal>
          <h2 id="kebutuhan" className="display text-3xl font-bold md:text-5xl md:leading-[1.5]">
            <TwoTone title={t.needs[0]} accent={t.needs[1]} />
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {ind.needs.map((n, i) => (
            <Reveal key={n.title} delay={i * 0.1} className="rounded-[20px] bg-surface p-6">
              <span className="display text-sm font-bold text-muted">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-lg font-semibold">{n.title}</h3>
              <p className="mt-2 text-muted">{n.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="solusi" className={`${container} mt-24 md:mt-[120px]`}>
        <Reveal>
          <h2 id="solusi" className="display text-3xl font-bold md:text-5xl md:leading-[1.5]">
            <TwoTone title={t.build[0]} accent={t.build[1]} />
          </h2>
        </Reveal>
        <ul className="mt-8 grid gap-3 md:grid-cols-3">
          {ind.solutions.map((s) => {
            const svc = getService(s.service, locale);
            return (
              <li key={s.title}>
                <Link href={lp(locale, `/services/${s.service}`)} className="group flex h-full flex-col gap-1 rounded-[20px] border border-line p-6 transition-colors hover:bg-surface">
                  <span className="font-semibold group-hover:underline">{s.title}</span>
                  <span className="text-sm text-muted">{s.text}</span>
                  {svc && <span className="mt-2 text-xs font-semibold uppercase tracking-[0.15em] text-muted">{svc.name}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {works.length > 0 && (
        <section id="karya" aria-labelledby="karya-judul" className={`${container} mt-24 scroll-mt-28 md:mt-[120px]`}>
          <Reveal>
            <h2 id="karya-judul" className="display text-3xl font-bold md:text-5xl md:leading-[1.5]">
              <TwoTone title={t.cases[0]} accent={t.cases[1]} />
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {works.map((c, i) => (
              <Reveal key={c.slug} delay={(i % 3) * 0.1}>
                <ProjectCard study={c} locale={locale} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <nav aria-labelledby="industri-lain" className={`${container} mt-24 md:mt-[120px]`}>
        <h2 id="industri-lain" className="display text-2xl font-bold md:text-4xl">
          <TwoTone title={t.others[0]} accent={t.others[1]} />
        </h2>
        <ul className="mt-6 grid gap-3 md:grid-cols-3">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={lp(locale, `/industri/${o.slug}`)} className="group flex h-full flex-col gap-1 rounded-[20px] bg-surface p-6">
                <span className="font-semibold group-hover:underline">{o.name}</span>
                <span className="text-sm text-muted">{o.seoTitle}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-24 md:mt-[120px]">
        <CtaBanner
          locale={locale}
          title={t.ctaTitle(ind.name)}
          description={t.ctaBody(ui[locale].replyTime)}
          whatsappText={t.wa(ind.name)}
        />
      </div>
    </>
  );
}
