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

export function generateStaticParams() {
  return getServices().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMetadata({ title: s.seoTitle, description: s.seoDescription, path: `/services/${s.slug}`, ownImage: true });
}

export default async function ServiceDetailPage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const byService = getCaseStudiesByService(s.slug);
  const related = byService.filter((c) => c.cover).slice(0, 3);
  const others = getServices().filter((x) => x.slug !== s.slug);
  // Panggung hero: studi kasus layanan ini dulu, lalu karya lain sebagai pelengkap.
  const pool = [...getCaseStudiesByService(s.slug), ...getCaseStudies()].filter((c, i, a) => c.cover && a.indexOf(c) === i);
  const [main] = pool;
  const visual = serviceVisuals[s.slug];
  const words = s.seoTitle.split(" ");
  const highlight = words.slice(-1)[0];
  const title = words.slice(0, -1).join(" ");

  return (
    <>
      <Breadcrumbs items={[{ name: "Layanan", path: "/services" }, { name: s.name, path: `/services/${s.slug}` }]} />
      <JsonLd data={serviceSchema(s, byService)} />
      <HeroSplit
        title={title}
        highlight={highlight}
        description={s.summary}
        actions={
          <>
            <ButtonLink href="/contact" size="lg" variant="accent">Konsultasikan Proyek</ButtonLink>
            <ButtonLink href="#lingkup" size="lg" variant="ghost">Lihat Lingkup</ButtonLink>
          </>
        }
        visual={
          <div className="relative mx-auto max-w-[560px] pb-16 md:pb-10">
            {visual && (
              <TiltFrame>
                <div className="relative aspect-[1042/800] bg-bg">
                  <Image src={visual.image} alt={visual.alt} fill priority sizes="(min-width: 768px) 560px, 110vw" className={`object-cover ${visual.imageDark ? "dark:hidden" : ""}`} />
                  {visual.imageDark && <Image src={visual.imageDark} alt={visual.alt} fill priority sizes="(min-width: 768px) 560px, 110vw" className="hidden object-cover dark:block" />}
                </div>
              </TiltFrame>
            )}
            {main && (
              <div className="layer absolute -bottom-2 -left-3 w-[58%] [--depth:-30px] md:-left-12">
                <Link href={`/works/${main.slug}`} className="float group block overflow-hidden rounded-2xl border border-line bg-bg shadow-2xl">
                  <Image src={main.cover!} alt={`Tampilan ${main.title} oleh ${main.client}`} width={1200} height={780} sizes="320px" className="block h-auto w-full" />
                  <span className="block px-3 py-2 text-xs md:text-sm">
                    <span className="text-muted">Studi kasus: </span>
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
          { id: "masalah", title: "Masalah yang kami selesaikan", body: <p>{s.problem}</p> },
          { id: "lingkup", title: "Lingkup", body: <ul className="list-disc space-y-1 pl-5">{s.scope.map((x) => <li key={x}>{x}</li>)}</ul> },
          { id: "deliverable", title: "Deliverable", body: <ul className="list-disc space-y-1 pl-5">{s.deliverables.map((x) => <li key={x}>{x}</li>)}</ul> },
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
              <TwoTone title="Karya" accent="Terkait" />
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {related.map((c, i) => (
              <Reveal key={c.slug} delay={i * 0.1}>
                <ProjectCard study={c} />
              </Reveal>
            ))}
          </div>
          <div className="mt-8">
            <TextLink href="/works">Lihat semua studi kasus di portofolio</TextLink>
          </div>
        </section>
      )}

      <nav aria-labelledby="layanan-lain" className={`${container} mt-24 md:mt-[120px]`}>
        <h2 id="layanan-lain" className="display text-2xl font-bold md:text-4xl">
          <TwoTone title="Layanan" accent="Lainnya" />
        </h2>
        <ul className="mt-6 grid gap-3 md:grid-cols-3">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/services/${o.slug}`} className="group flex h-full flex-col gap-1 rounded-[20px] border border-transparent bg-surface p-6 transition-colors hover:border-line">
                <span className="font-semibold group-hover:underline">{o.seoTitle}</span>
                <span className="text-sm text-muted">{o.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-24 md:mt-[120px]">
        <CtaBanner
          title={`Butuh ${s.name}? Mari bahas kebutuhan Anda.`}
          href={`/contact?layanan=${s.slug}#form-inquiry`}
          whatsappText={`Halo HITS Digital Studio, saya ingin konsultasi ${s.name}.`}
        />
      </div>
    </>
  );
}
