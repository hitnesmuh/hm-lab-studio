import type { Metadata } from "next";
import { CtaBanner } from "@/components/cta-banner";
import { ButtonLink, FeatureSplit, PageHero, container } from "@/components/page-sections";
import { Chevron } from "@/components/ui/button";
import { JsonLd } from "@/components/json-ld";
import { servicesFaq } from "@/content/faq";
import { getServices } from "@/lib/content";
import uiuxImage from "../../../public/images/home/services.jpg";

export const metadata: Metadata = {
  title: "Layanan UI/UX, Website, Web App & Mobile",
  description: "Empat layanan inti dari riset UX sampai rilis aplikasi. Pilih layanan yang sesuai kebutuhan bisnis Anda.",
  alternates: { canonical: "/services" },
};

const splitName = (name: string) => {
  const i = name.lastIndexOf(" ");
  return { title: name.slice(0, i), accent: name.slice(i + 1) };
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Layanan UI/UX, Website,"
        accent="Web App & Mobile Development"
        description="Empat layanan, satu tim yang sama dari awal sampai rilis."
        actions={
          <>
            <ButtonLink href="/contact" size="lg">Diskusikan Proyek Anda</ButtonLink>
            <ButtonLink href="#ui-ux-design" size="lg" variant="ghost">Lihat Selengkapnya</ButtonLink>
          </>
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
                image={i === 0 ? uiuxImage : undefined}
                imageAlt={i === 0 ? "Tim merancang wireframe di atas kertas" : ""}
                placeholder={`[TBD: foto ${s.name}]`}
                reverse={i % 2 === 1}
                actions={
                  <>
                    <ButtonLink href={`/services/${s.slug}`}>Pelajari {s.shortName}</ButtonLink>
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
        <h2 id="faq" className="display text-3xl font-bold md:text-5xl">FAQ</h2>
        <div className="mt-8 flex flex-col gap-4">
          {servicesFaq.map((f) => (
            <details key={f.question} name="faq" className="group rounded-[20px] bg-surface px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                {f.question}
                <Chevron className="size-5 shrink-0 rotate-90 transition-transform duration-200 group-open:-rotate-90 motion-reduce:transition-none" />
              </summary>
              <div className="mt-3 max-w-4xl space-y-2 text-sm text-muted md:text-base">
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
        </div>
      </section>

      <div className="mt-24 md:mt-[120px]">
        <CtaBanner />
      </div>
    </>
  );
}
