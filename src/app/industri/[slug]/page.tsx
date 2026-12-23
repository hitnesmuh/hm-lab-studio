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

export function generateStaticParams() {
  return getIndustries().map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industri/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) return {};
  const branded = `${ind.seoTitle} — ${site.name}`;
  return pageMetadata({
    title: branded.length <= TITLE_MAX ? ind.seoTitle : { absolute: ind.seoTitle },
    description: ind.seoDescription,
    path: `/industri/${ind.slug}`,
  });
}

export default async function IndustryPage({ params }: PageProps<"/industri/[slug]">) {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) notFound();
  const works = ind.caseStudies.flatMap((s) => getCaseStudy(s) ?? []);
  const words = ind.seoTitle.split(" ");
  const others = getIndustries().filter((x) => x.slug !== ind.slug);
  const path = `/industri/${ind.slug}`;

  return (
    <>
      <Breadcrumbs items={[{ name: "Layanan", path: "/services" }, { name: ind.name, path }]} />
      <JsonLd
        data={collectionSchema({
          path,
          name: ind.seoTitle,
          description: ind.seoDescription,
          items: works.map((c) => ({ url: absUrl(`/works/${c.slug}`), name: `${c.title} — ${c.client}` })),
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
            <ButtonLink href="#karya" size="lg" variant="accent">Lihat Studi Kasus</ButtonLink>
            <ButtonLink href="/contact" size="lg" variant="ghost">Konsultasikan Proyek</ButtonLink>
          </>
        }
      />

      <section aria-labelledby="kebutuhan" className={`${container} mt-16 md:mt-[120px]`}>
        <Reveal>
          <h2 id="kebutuhan" className="display text-3xl font-bold md:text-5xl md:leading-[1.5]">
            <TwoTone title="Kebutuhan yang" accent="Kami Pahami" />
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
            <TwoTone title="Yang Kami" accent="Bangun" />
          </h2>
        </Reveal>
        <ul className="mt-8 grid gap-3 md:grid-cols-3">
          {ind.solutions.map((s) => {
            const svc = getService(s.service);
            return (
              <li key={s.title}>
                <Link href={`/services/${s.service}`} className="group flex h-full flex-col gap-1 rounded-[20px] border border-line p-6 transition-colors hover:bg-surface">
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
              <TwoTone title="Studi" accent="Kasus" />
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {works.map((c, i) => (
              <Reveal key={c.slug} delay={(i % 3) * 0.1}>
                <ProjectCard study={c} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <nav aria-labelledby="industri-lain" className={`${container} mt-24 md:mt-[120px]`}>
        <h2 id="industri-lain" className="display text-2xl font-bold md:text-4xl">
          <TwoTone title="Industri" accent="Lainnya" />
        </h2>
        <ul className="mt-6 grid gap-3 md:grid-cols-3">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/industri/${o.slug}`} className="group flex h-full flex-col gap-1 rounded-[20px] bg-surface p-6">
                <span className="font-semibold group-hover:underline">{o.name}</span>
                <span className="text-sm text-muted">{o.seoTitle}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-24 md:mt-[120px]">
        <CtaBanner
          title={`Membangun produk digital untuk ${ind.name.toLowerCase()}?`}
          description={`Ceritakan kebutuhan Anda. Kami balas dalam ${site.replyTime} dengan langkah awal yang jelas, tanpa komitmen.`}
          whatsappText={`Halo HITS Digital Studio, saya ingin konsultasi proyek di bidang ${ind.name}.`}
        />
      </div>
    </>
  );
}
