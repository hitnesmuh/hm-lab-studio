import { Reveal } from "@/components/ui/reveal";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getCaseStudies, getCaseStudy, getCaseStudyGallery, getService } from "@/lib/content";
import { CtaBanner } from "@/components/cta-banner";
import { ButtonLink, HeroCover, ProjectCard, TwoTone, container } from "@/components/page-sections";
import { Breadcrumbs, JsonLd } from "@/components/json-ld";
import { getTestimonialFor } from "@/lib/content/testimonials";
import { caseStudyDescription, caseStudySchema, caseStudyTitle, pageMetadata } from "@/lib/seo";
import { lp, type Locale } from "@/i18n/config";
import { ui } from "@/i18n/ui";

const copy = {
  id: {
    crumb: "Karya",
    details: "Lihat Detail",
    galleryBtn: "Tampilan Desain",
    allWorks: "Semua Karya",
    summary: ["Ringkasan", "Proyek"],
    client: "Klien",
    industry: "Industri",
    year: "Tahun",
    services: "Layanan",
    challenge: "Tantangan",
    approach: "Pendekatan",
    solution: "Solusi",
    gallery: ["Tampilan", "Desain"],
    features: ["Fitur", "Utama"],
    scope: ["Cakupan", "Proyek"],
    quote: ["Kata", "Klien"],
    more: ["Karya", "Lainnya"],
    ctaTitle: "Punya kebutuhan serupa? Mari bahas solusinya.",
    ctaBody: (services: string, reply: string) =>
      `Kami siap membantu lewat ${services} untuk bisnis Anda. Ceritakan kebutuhannya, kami balas dalam ${reply}, tanpa komitmen.`,
    wa: (title: string) => `Halo HITS Digital Studio, saya tertarik membuat proyek seperti "${title}". Boleh konsultasi?`,
  },
  en: {
    crumb: "Work",
    details: "See Details",
    galleryBtn: "Design Screens",
    allWorks: "All Work",
    summary: ["Project", "Overview"],
    client: "Client",
    industry: "Industry",
    year: "Year",
    services: "Services",
    challenge: "Challenge",
    approach: "Approach",
    solution: "Solution",
    gallery: ["Design", "Screens"],
    features: ["Key", "Features"],
    scope: ["Project", "Scope"],
    quote: ["Client", "Words"],
    more: ["More", "Work"],
    ctaTitle: "Have a similar need? Let's talk it through.",
    ctaBody: (services: string, reply: string) =>
      `We can help with ${services} for your business. Tell us what you need and we'll reply within ${reply}, with no commitment.`,
    wa: (title: string) => `Hi HITS Digital Studio, I'm interested in building a project like "${title}". Could we talk?`,
  },
} satisfies Record<Locale, unknown>;

/** "A", "A dan B", "A, B, dan C" (English: "A and B", "A, B, and C"). */
const listJoin = (xs: string[], locale: Locale) => {
  const and = locale === "en" ? "and" : "dan";
  if (xs.length < 2) return xs[0] ?? (locale === "en" ? "our services" : "layanan kami");
  return `${xs.slice(0, -1).join(", ")}${xs.length > 2 ? "," : ""} ${and} ${xs.at(-1)}`;
};

export const caseStudyStaticParams = () => getCaseStudies().map((c) => ({ slug: c.slug }));

export function caseStudyMetadata(slug: string, locale: Locale): Metadata {
  const c = getCaseStudy(slug, locale);
  if (!c) return {};
  const meta = pageMetadata({ title: caseStudyTitle(c, locale), description: caseStudyDescription(c, locale), path: `/works/${c.slug}`, ownImage: true, locale });
  return { ...meta, openGraph: { ...meta.openGraph, type: "article" } };
}

export function CaseStudyView({ slug, locale }: { slug: string; locale: Locale }) {
  const c = getCaseStudy(slug, locale);
  if (!c) notFound();
  const t = copy[locale];
  const gallery = getCaseStudyGallery(c.slug, locale);
  const usedServices = c.services.flatMap((x) => getService(x, locale) ?? []);
  // Karya lain dengan layanan "terberat" yang sama (mis. Mobile Development), lalu klien yang sama.
  const primary = c.services.at(-1);
  const relatedWorks = getCaseStudies(locale)
    .filter((o) => o.slug !== c.slug && o.cover)
    .map((o) => ({ o, score: (primary && o.services.includes(primary) ? 2 : 0) + (o.client === c.client ? 1 : 0) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ o }) => o);

  const found = getTestimonialFor(c.slug);
  // English hanya memakai kutipan yang sudah diterjemahkan (quoteEn); tanpa itu blok tidak tampil.
  const quote = locale === "en" ? found?.quoteEn : found?.quote;
  const testimonial = found && quote ? { client: found.client, quote } : undefined;
  const results = c.results.filter((r) => !`${r.label}${r.value}`.includes("[TBD"));
  const sections = [
    { id: "tantangan", title: t.challenge, body: c.challenge },
    { id: "pendekatan", title: t.approach, body: c.approach },
    { id: "solusi", title: t.solution, body: c.solution },
    // Bagian tanpa isi (proyek yang baru ditambahkan) tidak ditampilkan.
  ].filter((s) => s.body && !s.body.includes("[TBD"));

  return (
    <article>
      <Breadcrumbs locale={locale} items={[{ name: t.crumb, path: "/works" }, { name: c.title, path: `/works/${c.slug}` }]} />
      <JsonLd data={caseStudySchema(c, locale)} />
      <header>
        <HeroCover
          title={c.title}
          highlight={`${ui[locale].card.by} ${c.client}`}
          locale={locale}
          size="md"
          description={c.summary}
          cover={c.cover}
          coverAlt={ui[locale].card.shot(c.title, c.client)}
          meta={[c.client, ...(c.year && !c.year.includes("[TBD") ? [c.year] : []), ...c.services.map((x) => getService(x, locale)?.name ?? x)]}
          actions={
            <>
              <ButtonLink href="#ringkasan" size="lg" variant="accent">{t.details}</ButtonLink>
              {gallery.length > 0 ? (
                <ButtonLink href="#tampilan" size="lg" variant="ghost">{t.galleryBtn}</ButtonLink>
              ) : (
                <ButtonLink href={lp(locale, "/works")} size="lg" variant="ghost">{t.allWorks}</ButtonLink>
              )}
            </>
          }
        />
      </header>

      <div className={`${container} mt-16 space-y-16 md:mt-[120px] md:space-y-20`}>
        <Reveal as="section" aria-labelledby="ringkasan-judul" id="ringkasan" className="scroll-mt-28">
          <h2 id="ringkasan-judul" className="display text-3xl font-bold md:text-5xl md:leading-[1.5]">
            <TwoTone title={t.summary[0]} accent={t.summary[1]} />
          </h2>
          <dl className="mt-6 grid grid-cols-2 gap-5 md:grid-flow-col md:auto-cols-fr md:grid-cols-none">
            {[
              [t.client, c.client],
              [t.industry, c.industry],
              [t.year, c.year],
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
                <dt className="text-sm text-muted">{t.services}</dt>
                <dd className="mt-1 font-semibold">
                  {usedServices.map((sv, i) => (
                    <span key={sv.slug}>
                      {i > 0 && ", "}
                      <Link href={lp(locale, `/services/${sv.slug}`)} className="underline decoration-line underline-offset-4 hover:decoration-current">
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
            <TwoTone title={t.gallery[0]} accent={t.gallery[1]} />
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
              <TwoTone title={t.features[0]} accent={t.features[1]} />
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
            <TwoTone title={t.scope[0]} accent={t.scope[1]} />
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
              <TwoTone title={t.quote[0]} accent={t.quote[1]} />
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
              <TwoTone title={t.more[0]} accent={t.more[1]} />
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {relatedWorks.map((o, i) => (
                <Reveal key={o.slug} delay={i * 0.1}>
                  <ProjectCard study={o} locale={locale} />
                </Reveal>
              ))}
            </div>
          </section>
        )}
      </div>

      <div className="mt-24 md:mt-[120px]">
        <CtaBanner
          locale={locale}
          title={t.ctaTitle}
          description={t.ctaBody(listJoin(usedServices.map((x) => x.name), locale), ui[locale].replyTime)}
          href={`/contact?layanan=${c.services.join(",")}#form-inquiry`}
          whatsappText={t.wa(c.title)}
        />
      </div>
    </article>
  );
}
