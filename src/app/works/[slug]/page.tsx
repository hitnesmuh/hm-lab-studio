import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCaseStudies, getCaseStudy, getService } from "@/lib/content";
import { CtaBanner } from "@/components/cta-banner";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return getCaseStudies().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/works/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) return {};
  return {
    title: `${c.title} — Studi Kasus`,
    description: c.summary,
    alternates: { canonical: `/works/${c.slug}` },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/works/[slug]">) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) notFound();

  const sections = [
    { id: "tantangan", title: "Tantangan", body: c.challenge },
    { id: "pendekatan", title: "Pendekatan", body: c.approach },
    { id: "solusi", title: "Solusi", body: c.solution },
  ];

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: c.title,
          description: c.summary,
          creator: { "@type": "Organization", name: site.name, url: site.url },
        }}
      />
      <header className="mx-auto max-w-[1200px] px-4 pt-12 md:px-8 md:pt-20">
        <Link href="/works" className="eyebrow hover:underline">← Semua karya</Link>
        <h1 className="display mt-4 text-[clamp(2.25rem,6vw,4.5rem)] font-bold">{c.title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted">{c.summary}</p>
        <div className="mt-10 grid aspect-[16/9] place-items-center rounded-[var(--radius-card)] bg-surface text-sm text-muted">
          [TBD: cover 2400×1350]
        </div>
      </header>

      <div className="mx-auto mt-16 grid max-w-[1200px] gap-12 px-4 md:grid-cols-12 md:px-8">
        <aside className="md:col-span-4">
          <dl className="grid grid-cols-2 gap-6 text-sm md:grid-cols-1">
            {[
              ["Klien", c.client],
              ["Industri", c.industry],
              ["Tahun", c.year],
              ["Layanan", c.services.map((s) => getService(s)?.name).join(", ")],
              ["Teknologi", c.stack.join(", ")],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="eyebrow">{k}</dt>
                <dd className="mt-1">{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
        <div className="space-y-12 md:col-span-8">
          {sections.map((s) => (
            <section key={s.id} aria-labelledby={s.id}>
              <h2 id={s.id} className="display text-2xl font-bold">{s.title}</h2>
              <p className="mt-4 text-muted">{s.body}</p>
            </section>
          ))}
          <section aria-labelledby="hasil">
            <h2 id="hasil" className="display text-2xl font-bold">Hasil</h2>
            <dl className="mt-6 grid gap-6 sm:grid-cols-3">
              {c.results.map((r, i) => (
                <div key={i} className="rounded-2xl bg-surface p-6">
                  <dd className="display text-3xl font-bold">{r.value}</dd>
                  <dt className="mt-2 text-sm text-muted">{r.label}</dt>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>

      <div className="mt-24">
        <CtaBanner title="Punya proyek serupa? Diskusikan dengan kami." />
      </div>
    </article>
  );
}
