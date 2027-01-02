import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { CtaBanner } from "@/components/cta-banner";
import { Breadcrumbs, JsonLd } from "@/components/json-ld";
import { TwoTone, container } from "@/components/page-sections";
import { formatDate, getInsights, readingMinutes } from "@/lib/content/insights";
import { absUrl, collectionSchema, pageMetadata } from "@/lib/seo";
import { lp, type Locale } from "@/i18n/config";

const copy = {
  id: {
    title: "Insight — Panduan Website & Aplikasi",
    description:
      "Panduan praktis seputar perencanaan website, web app, aplikasi mobile, dan UI/UX: dari menyusun brief hingga memahami tahapan proyek, oleh HITS Digital Studio.",
    crumb: "Insight",
    name: "Insight HITS Digital Studio",
    h1: ["Panduan Membangun", "Produk Digital"],
    lead: "Catatan praktis dari proses kerja kami untuk membantu Anda merencanakan website, web app, dan aplikasi dengan lebih percaya diri.",
    minutes: (n: number) => `${n} menit baca`,
    ctaTitle: "Punya rencana proyek? Diskusikan dengan kami.",
    wa: "Halo HITS Digital Studio, saya ingin berdiskusi tentang rencana proyek saya.",
  },
  en: {
    title: "Insights — Website & App Guides",
    description:
      "Practical guides on planning websites, web apps, mobile apps, and UI/UX: from writing a brief to understanding project stages, by HITS Digital Studio.",
    crumb: "Insights",
    name: "HITS Digital Studio Insights",
    h1: ["Guides to Building", "Digital Products"],
    lead: "Practical notes from how we work, to help you plan your website, web app, or mobile app with more confidence.",
    minutes: (n: number) => `${n} min read`,
    ctaTitle: "Planning a project? Let's talk it through.",
    wa: "Hi HITS Digital Studio, I'd like to talk about my project plans.",
  },
} satisfies Record<Locale, unknown>;

/** RSS hanya tersedia dalam Bahasa Indonesia. */
export const insightsFeed = { "application/rss+xml": [{ url: "/insights/feed.xml", title: "Insight — HITS Digital Studio" }] };

export function insightsMetadata(locale: Locale): Metadata {
  const c = copy[locale];
  const base = pageMetadata({ title: c.title, description: c.description, path: "/insights", locale });
  return { ...base, alternates: { ...base.alternates, ...(locale === "id" && { types: insightsFeed }) } };
}

export function InsightsView({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const articles = getInsights(locale);
  return (
    <>
      <Breadcrumbs locale={locale} items={[{ name: c.crumb, path: "/insights" }]} />
      <JsonLd
        data={collectionSchema({
          path: lp(locale, "/insights"),
          name: c.name,
          description: c.description,
          items: articles.map((a) => ({ url: absUrl(lp(locale, `/insights/${a.slug}`)), name: a.title })),
          locale,
        })}
      />
      <section className={`${container} pt-12 md:pt-20`}>
        <p className="rise eyebrow">{c.crumb}</p>
        <h1 className="rise-solid display mt-3 text-[clamp(2.25rem,4.4vw,4rem)] font-bold leading-[1.05] [--d:0.05s]">
          <TwoTone title={c.h1[0]} accent={c.h1[1]} />
        </h1>
        <p className="rise mt-6 max-w-2xl text-muted [--d:0.15s] md:text-lg">{c.lead}</p>
        <ul className="mt-12 grid gap-5 md:grid-cols-2">
          {articles.map((a, i) => (
            <Reveal as="li" key={a.slug} delay={(i % 2) * 0.1}>
              <Link
                href={lp(locale, `/insights/${a.slug}`)}
                className="group flex h-full flex-col gap-3 rounded-[24px] border border-line bg-surface p-6 transition-colors hover:border-ink/30 md:p-8"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">{a.category}</span>
                <h2 className="display text-xl font-bold leading-snug group-hover:underline md:text-2xl">{a.title}</h2>
                <p className="text-muted">{a.description}</p>
                <p className="mt-auto pt-2 text-sm text-muted">
                  <time dateTime={a.published}>{formatDate(a.published, locale)}</time> · {c.minutes(readingMinutes(a))}
                </p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>
      <div className="mt-24 md:mt-[120px]">
        <CtaBanner locale={locale} title={c.ctaTitle} whatsappText={c.wa} />
      </div>
    </>
  );
}
