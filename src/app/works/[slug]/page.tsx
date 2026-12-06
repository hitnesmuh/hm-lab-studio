import { Reveal } from "@/components/ui/reveal";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getCaseStudies, getCaseStudy, getCaseStudyGallery, getService } from "@/lib/content";
import { CtaBanner } from "@/components/cta-banner";
import { ButtonLink, Hero3D, HeroStage, TwoTone, container } from "@/components/page-sections";
import { Breadcrumbs, JsonLd } from "@/components/json-ld";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return getCaseStudies().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/works/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) return {};
  return {
    title: `${c.title} oleh ${c.client}`.length > 42 ? `${c.title} oleh ${c.client}` : `${c.title} oleh ${c.client} — Studi Kasus`,
    description: c.summary,
    alternates: { canonical: `/works/${c.slug}` },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/works/[slug]">) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) notFound();
  const gallery = getCaseStudyGallery(c.slug);
  // Kartu samping hero: karya lain dari klien yang sama dulu, lalu karya lain.
  const all = getCaseStudies().filter((x) => x.slug !== c.slug && x.cover);
  const others = [...all.filter((x) => x.client === c.client), ...all.filter((x) => x.client !== c.client)];

  const results = c.results.filter((r) => !`${r.label}${r.value}`.includes("[TBD"));
  const sections = [
    { id: "tantangan", title: "Tantangan", body: c.challenge },
    { id: "pendekatan", title: "Pendekatan", body: c.approach },
    { id: "solusi", title: "Solusi", body: c.solution },
  ];

  return (
    <article>
      <Breadcrumbs items={[{ name: "Karya", path: "/works" }, { name: c.title, path: `/works/${c.slug}` }]} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: `${c.title} oleh ${c.client}`,
          description: c.summary,
          creator: { "@type": "Organization", name: site.name, url: site.url },
        }}
      />
      <header>
        <Hero3D
          eyebrow={`${c.categories.join(" & ")}${c.year && !c.year.includes("[TBD") ? ` · ${c.year}` : ""}`}
          title={c.title}
          highlight={`oleh ${c.client}`}
          size="md"
          description={c.summary}
          actions={
            <>
              <ButtonLink href="#ringkasan" size="lg" variant="accent">Lihat Detail</ButtonLink>
              <ButtonLink href="/works" size="lg" variant="ghost">Semua Karya</ButtonLink>
            </>
          }
          stage={
            <HeroStage
              left={others[0]?.cover}
              right={others[1]?.cover}
              screen={
                c.cover ? (
                  <Image src={c.cover} alt={`Tampilan ${c.title} oleh ${c.client}`} fill priority sizes="(min-width: 768px) 700px, 110vw" className="object-cover" />
                ) : (
                  <div className="absolute inset-0 grid place-items-center bg-line text-sm text-muted">[TBD: mockup layar proyek]</div>
                )
              }
            />
          }
        />
      </header>

      <div className={`${container} mt-16 space-y-16 md:mt-[120px] md:space-y-20`}>
        <Reveal as="section" aria-labelledby="ringkasan" id="ringkasan" className="scroll-mt-28">
          <h2 id="ringkasan-judul" className="display text-3xl font-bold md:text-5xl md:leading-[1.5]">
            <TwoTone title="Ringkasan" accent="Proyek" />
          </h2>
          <dl className="mt-6 grid grid-cols-2 gap-5 md:grid-flow-col md:auto-cols-fr md:grid-cols-none">
            {[
              ["Klien", c.client],
              ["Industri", c.industry],
              ["Tahun", c.year],
              ["Layanan", c.services.map((s) => getService(s)?.name).join(", ")],
            ]
              // Tahun disembunyikan sampai pemilik mengisi tahun per proyek.
              .filter(([, v]) => v && !v.includes("[TBD"))
              .map(([k, v]) => (
              <div key={k} className="rounded-[20px] bg-surface px-6 py-5">
                <dt className="text-sm text-muted">{k}</dt>
                <dd className="mt-1 font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {sections.map((s) => (
          <Reveal as="section" key={s.id} aria-labelledby={s.id}>
            <h2 id={s.id} className="display text-3xl font-bold md:text-5xl md:leading-[1.5]">{s.title}</h2>
            <p className="mt-2 max-w-4xl text-muted md:text-lg">{s.body}</p>
          </Reveal>
        ))}

        <Reveal as="section" aria-labelledby="tampilan">
          <h2 id="tampilan" className="display text-3xl font-bold md:text-5xl md:leading-[1.5]">
            <TwoTone title="Tampilan" accent="Desain" />
          </h2>
          <div className="mt-6 rounded-[20px] bg-surface p-4 md:p-10">
            {gallery.length > 0 ? (
              <ul
                className={`mx-auto grid gap-4 ${gallery.length >= 3 ? "md:grid-cols-3" : "grid-cols-2"}`}
                // 2 potongan berasal dari cover kecil: batasi lebar agar tidak di-upscale berlebihan.
                style={gallery.length < 3 ? { maxWidth: Math.round(gallery[0].width * 2.2) + 16 } : undefined}
              >
                {gallery.map((g, i) => (
                  <Reveal as="li" key={g.src} delay={i * 0.1} className="group overflow-hidden rounded-[16px] bg-line">
                    <Image
                      src={g.src}
                      alt={g.alt}
                      width={g.width}
                      height={g.height}
                      sizes={gallery.length >= 3 ? "(min-width: 768px) 376px, 110vw" : `(min-width: 640px) ${Math.round(g.width * 1.1)}px, 50vw`}
                      className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  </Reveal>
                ))}
              </ul>
            ) : (
              <>
                <p className="text-lg font-semibold">[TBD: nama modul]</p>
                <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
                  {[1, 2, 3, 4].map((n) => (
                    <div key={n} className="grid aspect-[9/19] place-items-center rounded-[16px] bg-line p-2 text-center text-xs text-muted">
                      [TBD: layar {n}]
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </Reveal>

        {c.features && (
          <Reveal as="section" aria-labelledby="fitur">
            <h2 id="fitur" className="display text-3xl font-bold md:text-5xl md:leading-[1.5]">
              <TwoTone title="Fitur" accent="Utama" />
            </h2>
            <ul className="mt-2 max-w-4xl list-disc space-y-1 pl-6 text-muted md:text-lg">
              {c.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
          </Reveal>
        )}

        {c.deliverables && (
          <Reveal as="section" aria-labelledby="deliverables">
            <h2 id="deliverables" className="display text-3xl font-bold md:text-5xl md:leading-[1.5]">Deliverables</h2>
            <ul className="mt-2 list-disc space-y-1 pl-6 text-muted md:text-lg">
              {c.deliverables.map((d) => <li key={d}>{d}</li>)}
            </ul>
          </Reveal>
        )}

        {c.stack.length > 0 && (
        <Reveal as="section" aria-labelledby="stack">
          <h2 id="stack" className="display text-3xl font-bold md:text-5xl md:leading-[1.5]">
            <TwoTone title="Tech" accent="Stack" />
          </h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {c.stack.map((t) => (
              <li key={t} className="rounded-full bg-surface px-4 py-2 text-xs font-medium">{t}</li>
            ))}
          </ul>
        </Reveal>
        )}

        {/* Ringkasan cakupan (fakta dari data proyek, bukan metrik terukur); disembunyikan bila kosong. */}
        {results.length > 0 && (
        <Reveal as="section" aria-labelledby="cakupan">
          <h2 id="cakupan" className="display text-3xl font-bold md:text-5xl md:leading-[1.5]">
            <TwoTone title="Cakupan" accent="Proyek" />
          </h2>
          <dl className="mt-6 grid gap-5 sm:grid-cols-3">
            {results.map((r, i) => (
              <div key={i} className="flex flex-col-reverse rounded-[20px] bg-surface p-6">
                <dt className="mt-2 text-sm text-muted">{r.label}</dt>
                <dd className="display text-xl font-bold leading-snug md:text-2xl">{r.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        )}
      </div>

      <div className="mt-24 md:mt-[120px]">
        <CtaBanner title="Punya tantangan serupa? Mari bahas solusinya." />
      </div>
    </article>
  );
}
