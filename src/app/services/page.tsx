import type { Metadata } from "next";
import { Reveal } from "@/components/ui/reveal";
import { CtaBanner } from "@/components/cta-banner";
import { ButtonLink, FeatureSplit, HeroSplit, container } from "@/components/page-sections";
import { PointerParallax } from "@/components/ui/pointer-parallax";
import Image from "next/image";
import { Chevron } from "@/components/ui/button";
import { Breadcrumbs, JsonLd } from "@/components/json-ld";
import { servicesFaq } from "@/content/faq";
import { getServices } from "@/lib/content";
import { serviceVisuals } from "@/lib/service-visuals";
import { absUrl, collectionSchema, pageMetadata } from "@/lib/seo";

const description =
  "Jasa UI/UX design, pembuatan website, web app, dan aplikasi mobile dalam satu tim. Lihat lingkup, estimasi durasi, dan cara kerja setiap layanan.";

export const metadata: Metadata = pageMetadata({
  title: "Layanan UI/UX, Web & Aplikasi Mobile",
  description,
  path: "/services",
});

const splitName = (name: string) => {
  const i = name.lastIndexOf(" ");
  return { title: name.slice(0, i), accent: name.slice(i + 1) };
};

export default function ServicesPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Layanan", path: "/services" }]} />
      <JsonLd
        data={collectionSchema({
          path: "/services",
          name: "Layanan HITS Digital Studio",
          description,
          items: getServices().map((s) => ({ url: absUrl(`/services/${s.slug}`), name: s.seoTitle })),
        })}
      />
      <HeroSplit
        title="Layanan UI/UX, Website, Web App &"
        highlight="Mobile Development"
        size="md"
        description="Empat layanan, satu tim yang sama dari riset sampai rilis. Tanpa repot mengoordinasikan banyak vendor."
        actions={
          <>
            <ButtonLink href="/contact" size="lg" variant="accent">Konsultasikan Proyek</ButtonLink>
            <ButtonLink href="#faq" size="lg" variant="ghost">Lihat FAQ</ButtonLink>
          </>
        }
        visual={
          <ul className="grid grid-cols-2 gap-3 md:gap-4" aria-label="Pilih layanan">
            {getServices().map((s, i) => {
              const v = serviceVisuals[s.slug];
              return (
                <li key={s.slug} className={i % 2 === 1 ? "translate-y-6 md:translate-y-10" : ""}>
                  <PointerParallax className="h-full">
                    <a href={`#${s.slug}`} className="tilt group relative block h-full overflow-hidden rounded-[22px] border border-line bg-surface p-2 hover:border-ink/30">
                      <div className="relative aspect-[1042/800] overflow-hidden rounded-[16px] bg-bg">
                        {v && (
                          <>
                            <Image src={v.image} alt="" fill priority={i < 2} sizes="(min-width: 768px) 260px, 50vw" className={`object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none ${v.imageDark ? "dark:hidden" : ""}`} />
                            {v.imageDark && <Image src={v.imageDark} alt="" fill sizes="(min-width: 768px) 260px, 50vw" className="hidden object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none dark:block" />}
                          </>
                        )}
                      </div>
                      <span className="flex items-center justify-between gap-2 px-2 pb-1 pt-3 text-sm font-semibold md:text-base">
                        {s.name}
                        <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-accent text-on-accent transition-transform duration-300 group-hover:translate-x-0.5">
                          <Chevron className="size-4" />
                        </span>
                      </span>
                      <span aria-hidden="true" className="tilt-glare pointer-events-none absolute inset-0" />
                    </a>
                  </PointerParallax>
                </li>
              );
            })}
          </ul>
        }
      />

      <div className="mt-16 space-y-20 md:mt-[120px] md:space-y-[120px]">
        {getServices().map((s, i) => {
          const { title, accent } = splitName(s.name);
          return (
            <div key={s.slug} id={s.slug} className="scroll-mt-28">
              <FeatureSplit
                id={`${s.slug}-judul`}
                title={title}
                accent={accent}
                intro={s.problem}
                bullets={s.scope}
                image={serviceVisuals[s.slug]?.image}
                imageDark={serviceVisuals[s.slug]?.imageDark}
                imageAlt={serviceVisuals[s.slug]?.alt}
                placeholder={`[TBD: foto ${s.name}]`}
                reverse={i % 2 === 1}
                actions={
                  <>
                    <ButtonLink href={`/services/${s.slug}`}>Pelajari {s.name}</ButtonLink>
                    <ButtonLink href="/works" variant="ghost">Lihat Karya</ButtonLink>
                  </>
                }
              />
            </div>
          );
        })}
      </div>

      <section aria-labelledby="faq" className={`${container} mt-24 md:mt-[120px]`}>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: servicesFaq.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: { "@type": "Answer", text: [...f.answer, ...(f.bullets ?? [])].join(" ") },
            })),
          }}
        />
        <Reveal>
          <p className="eyebrow">Sebelum memulai</p>
          <h2 id="faq" className="display mt-3 text-3xl font-bold md:text-5xl">
            Pertanyaan yang <span className="text-muted">Sering Diajukan</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="mt-8 flex flex-col gap-4">
          {servicesFaq.map((f) => (
            <details
              key={f.question}
              name="faq"
              className="group rounded-[20px] border border-transparent bg-surface px-6 py-5 transition-colors hover:border-line open:border-line"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                {f.question}
                <Chevron className="size-5 shrink-0 rotate-90 transition-transform duration-200 group-open:-rotate-90 motion-reduce:transition-none" />
              </summary>
              <div className="details-body mt-3 max-w-4xl space-y-2 text-sm text-muted md:text-base">
                {f.answer.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {f.bullets && (
                  <ul className="list-disc space-y-1 pl-5">
                    {f.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            </details>
          ))}
        </Reveal>
      </section>

      <div className="mt-24 md:mt-[120px]">
        <CtaBanner />
      </div>
    </>
  );
}
