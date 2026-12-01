import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCaseStudiesByService, getService, getServices } from "@/lib/content";
import { ButtonLink, PageHero, ProjectCard, TwoTone, container } from "@/components/page-sections";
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
      <PageHero
        title={s.seoTitle}
        description={s.summary}
        actions={
          <>
            <ButtonLink href="/contact" size="lg">Diskusikan Proyek Anda</ButtonLink>
            <ButtonLink href="/works" size="lg" variant="ghost">Lihat Karya</ButtonLink>
          </>
        }
      />

      <div className={`${container} mt-16 grid gap-5 md:mt-[120px] md:grid-cols-3`}>
        {[
          { id: "masalah", title: "Masalah yang kami selesaikan", body: <p>{s.problem}</p> },
          { id: "lingkup", title: "Lingkup", body: <ul className="list-disc space-y-1 pl-5">{s.scope.map((x) => <li key={x}>{x}</li>)}</ul> },
          { id: "deliverable", title: "Deliverable", body: <ul className="list-disc space-y-1 pl-5">{s.deliverables.map((x) => <li key={x}>{x}</li>)}</ul> },
        ].map((b) => (
          <section key={b.id} aria-labelledby={b.id} className="rounded-[20px] bg-surface p-6">
            <h2 id={b.id} className="text-lg font-semibold">{b.title}</h2>
            <div className="mt-3 text-muted">{b.body}</div>
          </section>
        ))}
      </div>

      {related.length > 0 && (
        <section aria-labelledby="terkait" className={`${container} mt-24 md:mt-[120px]`}>
          <h2 id="terkait" className="display text-3xl font-bold md:text-5xl md:leading-[1.5]">
            <TwoTone title="Karya" accent="Terkait" />
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {related.map((c) => <ProjectCard key={c.slug} study={c} />)}
          </div>
        </section>
      )}

      <div className="mt-24 md:mt-[120px]">
        <CtaBanner title={`Butuh ${s.name}? Diskusikan dengan kami.`} />
      </div>
    </>
  );
}
