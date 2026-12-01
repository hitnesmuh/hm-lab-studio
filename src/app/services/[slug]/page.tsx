import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCaseStudiesByService, getService, getServices } from "@/lib/content";
import { CaseStudyCard } from "@/components/cards";
import { CtaBanner } from "@/components/cta-banner";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return getServices().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return { title: s.seoTitle, description: s.seoDescription, alternates: { canonical: `/services/${s.slug}` } };
}

export default async function ServiceDetailPage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const related = getCaseStudiesByService(s.slug).slice(0, 2);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.name,
          description: s.seoDescription,
          provider: { "@type": "Organization", name: site.name, url: site.url },
          areaServed: "ID",
        }}
      />
      <section className="mx-auto max-w-[1200px] px-4 pt-12 md:px-8 md:pt-20">
        <p className="eyebrow">Layanan</p>
        <h1 className="display mt-4 text-[clamp(2rem,5.5vw,4.5rem)] font-bold">{s.seoTitle}</h1>
        <p className="mt-8 max-w-2xl text-lg text-muted">{s.summary}</p>
      </section>

      <div className="mx-auto mt-20 grid max-w-[1200px] gap-12 px-4 md:grid-cols-3 md:px-8">
        <section aria-labelledby="masalah">
          <h2 id="masalah" className="text-xl font-semibold">Masalah yang kami selesaikan</h2>
          <p className="mt-3 text-muted">{s.problem}</p>
        </section>
        <section aria-labelledby="lingkup">
          <h2 id="lingkup" className="text-xl font-semibold">Lingkup</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-muted">{s.scope.map((x) => <li key={x}>{x}</li>)}</ul>
        </section>
        <section aria-labelledby="deliverable">
          <h2 id="deliverable" className="text-xl font-semibold">Deliverable</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-muted">{s.deliverables.map((x) => <li key={x}>{x}</li>)}</ul>
        </section>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="terkait" className="mx-auto mt-24 max-w-[1200px] px-4 md:px-8">
          <h2 id="terkait" className="display text-3xl font-bold">Case study terkait</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            {related.map((c) => <CaseStudyCard key={c.slug} study={c} />)}
          </div>
        </section>
      )}

      <div className="mt-24">
        <CtaBanner title={`Butuh ${s.name}? Diskusikan dengan kami.`} />
      </div>
    </>
  );
}
