import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { CtaBanner } from "@/components/cta-banner";
import { Breadcrumbs, JsonLd } from "@/components/json-ld";
import { TwoTone, container } from "@/components/page-sections";
import { formatDate, getInsights, readingMinutes } from "@/lib/content/insights";
import { absUrl, collectionSchema, pageMetadata } from "@/lib/seo";

const description =
  "Panduan praktis seputar perencanaan website, web app, aplikasi mobile, dan UI/UX: dari menyusun brief hingga memahami tahapan proyek, oleh HITS Digital Studio.";

const base = pageMetadata({
  title: "Insight — Panduan Website & Aplikasi",
  description,
  path: "/insights",
});
export const metadata: Metadata = { ...base, alternates: { ...base.alternates, types: { "application/rss+xml": [{ url: "/insights/feed.xml", title: "Insight — HITS Digital Studio" }] } } };

export default function InsightsPage() {
  const articles = getInsights();
  return (
    <>
      <Breadcrumbs items={[{ name: "Insight", path: "/insights" }]} />
      <JsonLd
        data={collectionSchema({
          path: "/insights",
          name: "Insight HITS Digital Studio",
          description,
          items: articles.map((a) => ({ url: absUrl(`/insights/${a.slug}`), name: a.title })),
        })}
      />
      <section className={`${container} pt-12 md:pt-20`}>
        <p className="rise eyebrow">Insight</p>
        <h1 className="rise-solid display mt-3 text-[clamp(2.25rem,4.4vw,4rem)] font-bold leading-[1.05] [--d:0.05s]">
          <TwoTone title="Panduan Membangun" accent="Produk Digital" />
        </h1>
        <p className="rise mt-6 max-w-2xl text-muted [--d:0.15s] md:text-lg">
          Catatan praktis dari proses kerja kami untuk membantu Anda merencanakan website, web app, dan aplikasi dengan lebih
          percaya diri.
        </p>
        <ul className="mt-12 grid gap-5 md:grid-cols-2">
          {articles.map((a, i) => (
            <Reveal as="li" key={a.slug} delay={(i % 2) * 0.1}>
              <Link
                href={`/insights/${a.slug}`}
                className="group flex h-full flex-col gap-3 rounded-[24px] border border-line bg-surface p-6 transition-colors hover:border-ink/30 md:p-8"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">{a.category}</span>
                <h2 className="display text-xl font-bold leading-snug group-hover:underline md:text-2xl">{a.title}</h2>
                <p className="text-muted">{a.description}</p>
                <p className="mt-auto pt-2 text-sm text-muted">
                  <time dateTime={a.published}>{formatDate(a.published)}</time> · {readingMinutes(a)} menit baca
                </p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>
      <div className="mt-24 md:mt-[120px]">
        <CtaBanner
          title="Punya rencana proyek? Diskusikan dengan kami."
          whatsappText="Halo HITS Digital Studio, saya ingin berdiskusi tentang rencana proyek saya."
        />
      </div>
    </>
  );
}
