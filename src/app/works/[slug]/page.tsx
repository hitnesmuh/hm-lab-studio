import { Reveal } from "@/components/ui/reveal";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getCaseStudies, getCaseStudy, getCaseStudyGallery, getService } from "@/lib/content";
import { CtaBanner } from "@/components/cta-banner";
import Link from "next/link";
import { ButtonLink, HeroCover, ProjectCard, TwoTone, container } from "@/components/page-sections";
import { Breadcrumbs, JsonLd } from "@/components/json-ld";
import { site } from "@/lib/site";
import { getTestimonialFor } from "@/lib/content/testimonials";
import { caseStudyDescription, caseStudySchema, caseStudyTitle, pageMetadata } from "@/lib/seo";

/** "A", "A dan B", "A, B, dan C". */
const listJoin = (xs: string[]) =>
  xs.length < 2 ? (xs[0] ?? "layanan kami") : `${xs.slice(0, -1).join(", ")}${xs.length > 2 ? "," : ""} dan ${xs.at(-1)}`;

export function generateStaticParams() {
  return getCaseStudies().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/works/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) return {};
  const meta = pageMetadata({ title: caseStudyTitle(c), description: caseStudyDescription(c), path: `/works/${c.slug}`, ownImage: true });
  return { ...meta, openGraph: { ...meta.openGraph, type: "article" } };
}

export default async function CaseStudyPage({ params }: PageProps<"/works/[slug]">) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) notFound();
  const gallery = getCaseStudyGallery(c.slug);
  const usedServices = c.services.flatMap((x) => getService(x) ?? []);
  // Karya lain dengan layanan "terberat" yang sama (mis. Mobile Development), lalu klien yang sama.
  const primary = c.services.at(-1);
  const relatedWorks = getCaseStudies()
    .filter((o) => o.slug !== c.slug && o.cover)
    .map((o) => ({ o, score: (primary && o.services.includes(primary) ? 2 : 0) + (o.client === c.client ? 1 : 0) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ o }) => o);

  const testimonial = getTestimonialFor(c.slug);
  const results = c.results.filter((r) => !`${r.label}${r.value}`.includes("[TBD"));
  const sections = [
    { id: "tantangan", title: "Tantangan", body: c.challenge },
    { id: "pendekatan", title: "Pendekatan", body: c.approach },
    { id: "solusi", title: "Solusi", body: c.solution },
    // Bagian tanpa isi (proyek yang baru ditambahkan) tidak ditampilkan.
  ].filter((s) => s.body && !s.body.includes("[TBD"));

  return (
    <article>
      <Breadcrumbs items={[{ name: "Karya", path: "/works" }, { name: c.title, path: `/works/${c.slug}` }]} />
      <JsonLd data={caseStudySchema(c)} />
      <header>
        <HeroCover
          title={c.title}
          highlight={`oleh ${c.client}`}
          size="md"
          description={c.summary}
          cover={c.cover}
          coverAlt={`Tampilan ${c.title} oleh ${c.client}`}
          meta={[c.client, ...(c.year && !c.year.includes("[TBD") ? [c.year] : []), ...c.services.map((x) => getService(x)?.name ?? x)]}
          actions={
            <>
              <ButtonLink href="#ringkasan" size="lg" variant="accent">Lihat Detail</ButtonLink>
              {gallery.length > 0 ? (
                <ButtonLink href="#tampilan" size="lg" variant="ghost">Tampilan Desain</ButtonLink>
              ) : (
                <ButtonLink href="/works" size="lg" variant="ghost">Semua Karya</ButtonLink>
              )}
            </>
          }
        />
      </header>

      <div className={`${container} mt-16 space-y-16 md:mt-[120px] md:space-y-20`}>
        <Reveal as="section" aria-labelledby="ringkasan-judul" id="ringkasan" className="scroll-mt-28">
          <h2 id="ringkasan-judul" className="display text-3xl font-bold md:text-5xl md:leading-[1.5]">
            <TwoTone title="Ringkasan" accent="Proyek" />
          </h2>
          <dl className="mt-6 grid grid-cols-2 gap-5 md:grid-flow-col md:auto-cols-fr md:grid-cols-none">
            {[
              ["Klien", c.client],
              ["Industri", c.industry],
              ["Tahun", c.year],
            ]
              // Tahun disembunyikan sampai pemilik mengisi tahun per proyek.
              .filter(([, v]) => v && !v.includes("[TBD"))
              .map(([k, v]) => (
              <div key={k} className="rounded-[20px] bg-surface px-6 py-5">
                <dt className="text-sm text-muted">{k}</dt>
                <dd className="mt-1 font-semibold">{v}</dd>
              </div>
            ))}
            {usedServices.length > 0 && (
              <div className="rounded-[20px] bg-surface px-6 py-5">
                <dt className="text-sm text-muted">Layanan</dt>
                <dd className="mt-1 font-semibold">
                  {usedServices.map((sv, i) => (
                    <span key={sv.slug}>
                      {i > 0 && ", "}
                      <Link href={`/services/${sv.slug}`} className="underline decoration-line underline-offset-4 hover:decoration-current">
                        {sv.name}
                      </Link>
                    </span>
                  ))}
                </dd>
              </div>
            )}
          </dl>
        </Reveal>

        {sections.map((s) => (
          <Reveal as="section" key={s.id} aria-labelledby={s.id}>
            <h2 id={s.id} className="display text-3xl font-bold md:text-5xl md:leading-[1.5]">{s.title}</h2>
            <p className="mt-2 max-w-4xl text-muted md:text-lg">{s.body}</p>
          </Reveal>
        ))}

        {gallery.length > 0 && (
        <Reveal as="section" aria-labelledby="tampilan">
          <h2 id="tampilan" className="display text-3xl font-bold md:text-5xl md:leading-[1.5]">
            <TwoTone title="Tampilan" accent="Desain" />
          </h2>
          <div className="mt-6 rounded-[20px] bg-surface p-4 md:p-10">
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
          </div>
        </Reveal>
        )}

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

        {testimonial && (
          <Reveal as="section" aria-labelledby="kata-klien">
            <h2 id="kata-klien" className="display text-3xl font-bold md:text-5xl md:leading-[1.5]">
              <TwoTone title="Kata" accent="Klien" />
            </h2>
            <figure className="mt-6 rounded-[20px] bg-ink p-6 text-on-ink md:p-10">
              <span aria-hidden="true" className="display text-5xl leading-none font-bold text-accent">
                &ldquo;
              </span>
              <blockquote className="mt-2 max-w-4xl text-lg leading-relaxed md:text-2xl">
                <p>{testimonial.quote}</p>
              </blockquote>
              <figcaption className="mt-6 text-sm font-bold md:text-base">{testimonial.client}</figcaption>
            </figure>
          </Reveal>
        )}

        {relatedWorks.length > 0 && (
          <section aria-labelledby="karya-lain">
            <h2 id="karya-lain" className="display text-3xl font-bold md:text-5xl md:leading-[1.5]">
              <TwoTone title="Karya" accent="Lainnya" />
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {relatedWorks.map((o, i) => (
                <Reveal key={o.slug} delay={i * 0.1}>
                  <ProjectCard study={o} />
                </Reveal>
              ))}
            </div>
          </section>
        )}
      </div>

      <div className="mt-24 md:mt-[120px]">
        <CtaBanner
          title="Punya kebutuhan serupa? Mari bahas solusinya."
          description={`Kami siap membantu lewat ${listJoin(usedServices.map((x) => x.name))} untuk bisnis Anda. Ceritakan kebutuhannya, kami balas dalam ${site.replyTime}, tanpa komitmen.`}
          href={`/contact?layanan=${c.services.join(",")}#form-inquiry`}
          whatsappText={`Halo HITS Digital Studio, saya tertarik membuat proyek seperti "${c.title}". Boleh konsultasi?`}
        />
      </div>
    </article>
  );
}
