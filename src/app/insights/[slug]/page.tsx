import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBanner } from "@/components/cta-banner";
import { Breadcrumbs, JsonLd } from "@/components/json-ld";
import { ButtonLink, ProjectCard, TextLink, TwoTone, container } from "@/components/page-sections";
import { getCaseStudy, getService } from "@/lib/content";
import { formatDate, getInsight, getInsights, readingMinutes, type InsightBlock } from "@/lib/content/insights";
import { articleSchema, pageMetadata, TITLE_MAX } from "@/lib/seo";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return getInsights().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = getInsight(slug);
  if (!a) return {};
  const title = a.seoTitle ?? a.title;
  const meta = pageMetadata({
    title: `${title} — ${site.name}`.length <= TITLE_MAX ? title : { absolute: title },
    description: a.description,
    path: `/insights/${a.slug}`,
    ownImage: true,
  });
  return { ...meta, alternates: { ...meta.alternates, types: { "application/rss+xml": [{ url: "/insights/feed.xml", title: "Insight — HITS Digital Studio" }] } }, openGraph: { ...meta.openGraph, type: "article", publishedTime: a.published, modifiedTime: a.updated ?? a.published } };
}

function Block({ block }: { block: InsightBlock }) {
  if (block.type === "p") return <p>{block.text}</p>;
  const List = block.type === "ol" ? "ol" : "ul";
  return (
    <List className={`space-y-2 pl-6 ${block.type === "ol" ? "list-decimal" : "list-disc"} marker:text-muted`}>
      {block.items.map((it) => (
        <li key={it}>{it}</li>
      ))}
    </List>
  );
}

export default async function InsightPage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const a = getInsight(slug);
  if (!a) notFound();
  const services = a.services.flatMap((s) => getService(s) ?? []);
  const works = a.caseStudies.flatMap((s) => getCaseStudy(s) ?? []);
  const others = getInsights().filter((x) => x.slug !== a.slug).slice(0, 3);
  const primary = services[0];

  return (
    <>
      <Breadcrumbs items={[{ name: "Insight", path: "/insights" }, { name: a.title, path: `/insights/${a.slug}` }]} />
      <JsonLd data={articleSchema(a)} />

      <article className={`${container} pt-12 md:pt-20`}>
        <div className="mx-auto max-w-[760px]">
          <p className="rise text-sm">
            <Link href="/insights" className="font-semibold hover:underline">Insight</Link>
            <span className="text-muted"> / {a.category}</span>
          </p>
          <h1 className="rise-solid display mt-4 text-[clamp(2rem,4.2vw,3.25rem)] font-bold leading-[1.1] [--d:0.05s]">{a.title}</h1>
          <p className="rise mt-4 text-sm text-muted [--d:0.1s]">
            {site.name} · <time dateTime={a.published}>{formatDate(a.published)}</time> · {readingMinutes(a)} menit baca
          </p>
          <p className="rise mt-8 text-lg leading-relaxed md:text-xl [--d:0.15s]">{a.intro}</p>

          <div className="mt-10 space-y-12 leading-relaxed text-ink/90 md:text-lg">
            {a.sections.map((s) => (
              <section key={s.heading} className="space-y-4">
                <h2 className="display text-2xl font-bold leading-snug text-ink md:text-3xl">{s.heading}</h2>
                {s.blocks.map((b, i) => (
                  <Block key={i} block={b} />
                ))}
              </section>
            ))}
          </div>

          {a.cta && (
            <div className="mt-10">
              <ButtonLink href={a.cta.href} size="lg" variant="accent">{a.cta.label}</ButtonLink>
            </div>
          )}

          {services.length > 0 && (
            <aside aria-labelledby="layanan-terkait" className="mt-14 rounded-[24px] border border-line bg-surface p-6 md:p-8">
              <h2 id="layanan-terkait" className="eyebrow">Layanan terkait</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {services.map((s) => (
                  <li key={s.slug}>
                    <TextLink href={`/services/${s.slug}`}>{s.name}</TextLink>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </article>

      {works.length > 0 && (
        <section aria-labelledby="contoh-proyek" className={`${container} mt-24 md:mt-[120px]`}>
          <h2 id="contoh-proyek" className="display text-3xl font-bold md:text-5xl md:leading-[1.5]">
            <TwoTone title="Contoh" accent="Proyek" />
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {works.map((c) => (
              <ProjectCard key={c.slug} study={c} />
            ))}
          </div>
        </section>
      )}

      {others.length > 0 && (
        <nav aria-labelledby="insight-lain" className={`${container} mt-24 md:mt-[120px]`}>
          <h2 id="insight-lain" className="display text-2xl font-bold md:text-4xl">
            <TwoTone title="Insight" accent="Lainnya" />
          </h2>
          <ul className="mt-6 grid gap-3 md:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/insights/${o.slug}`} className="group flex h-full flex-col gap-1 rounded-[20px] bg-surface p-6">
                  <span className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">{o.category}</span>
                  <span className="font-semibold group-hover:underline">{o.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className="mt-24 md:mt-[120px]">
        <CtaBanner
          title="Siap memulai proyek Anda?"
          href={primary ? `/contact?layanan=${primary.slug}#form-inquiry` : "/contact"}
          whatsappText={`Halo HITS Digital Studio, saya baru membaca artikel "${a.title}" dan ingin berdiskusi.`}
        />
      </div>
    </>
  );
}
