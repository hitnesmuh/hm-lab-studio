import type { Metadata } from "next";
import { Reveal } from "@/components/ui/reveal";
import { CtaBanner } from "@/components/cta-banner";
import { ButtonLink, FeatureSplit, Hero3D, HeroStage, container } from "@/components/page-sections";
import Image from "next/image";
import { Chevron } from "@/components/ui/button";
import { Breadcrumbs, JsonLd } from "@/components/json-ld";
import { servicesFaq } from "@/content/faq";
import { getServices } from "@/lib/content";
import type { StaticImageData } from "next/image";
import uiuxImage from "../../../public/images/home/services.jpg";
import websiteLight from "../../../public/images/services/services-website-illustration-light-1042x800.svg";
import websiteDark from "../../../public/images/services/services-website-illustration-dark-1042x800.svg";
import webappLight from "../../../public/images/services/services-webapp-illustration-light-1042x800.svg";
import webappDark from "../../../public/images/services/services-webapp-illustration-dark-1042x800.svg";
import mobileLight from "../../../public/images/services/services-mobile-illustration-light-1042x800.svg";
import mobileDark from "../../../public/images/services/services-mobile-illustration-dark-1042x800.svg";

export const metadata: Metadata = {
  title: "Layanan UI/UX, Website, Web App & Mobile",
  description: "Jasa UI/UX design, pembuatan website, web app, dan aplikasi mobile dalam satu tim. Lihat lingkup, estimasi durasi, dan cara kerja setiap layanan.",
  alternates: { canonical: "/services" },
};

/** Visual per layanan (kunci = slug). */
const serviceVisuals: Record<string, { image: StaticImageData; imageDark?: StaticImageData; alt: string }> = {
  "ui-ux-design": { image: uiuxImage, alt: "Tim merancang wireframe di atas kertas" },
  "website-development": {
    image: websiteLight,
    imageDark: websiteDark,
    alt: "Ilustrasi jendela browser berisi tata letak halaman website: navigasi, hero, dan kartu fitur",
  },
  "web-app-development": {
    image: webappLight,
    imageDark: webappDark,
    alt: "Ilustrasi dashboard web app dengan kartu ringkasan, grafik garis, grafik batang, dan tabel data",
  },
  "mobile-development": {
    image: mobileLight,
    imageDark: mobileDark,
    alt: "Ilustrasi tiga layar aplikasi mobile: beranda, detail, dan statistik",
  },
};

const splitName = (name: string) => {
  const i = name.lastIndexOf(" ");
  return { title: name.slice(0, i), accent: name.slice(i + 1) };
};

export default function ServicesPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Layanan", path: "/services" }]} />
      <Hero3D
        eyebrow="Layanan · 4 keahlian, 1 tim"
        title="Layanan UI/UX, Website, Web App &"
        highlight="Mobile Development"
        size="md"
        description="Empat layanan, satu tim yang sama dari riset sampai rilis. Tanpa repot mengoordinasikan banyak vendor."
        actions={
          <>
            <ButtonLink href="/contact" size="lg" variant="accent">Konsultasikan Proyek</ButtonLink>
            <ButtonLink href="#ui-ux-design" size="lg" variant="ghost">Bandingkan Layanan</ButtonLink>
          </>
        }
        stage={
          <HeroStage
            left={webappLight}
            right={mobileLight}
            href="#website-development"
            caption={<span className="font-semibold text-ink group-hover:underline">Website, web app, dan mobile dari satu tim</span>}
            screen={
              <div role="img" aria-label="Ilustrasi jendela browser berisi tata letak halaman website" className="absolute inset-0 bg-bg">
                <Image src={websiteLight} alt="" fill priority sizes="(min-width: 768px) 700px, 110vw" className="object-cover dark:hidden" />
                <Image src={websiteDark} alt="" fill priority sizes="(min-width: 768px) 700px, 110vw" className="hidden object-cover dark:block" />
              </div>
            }
          />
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
