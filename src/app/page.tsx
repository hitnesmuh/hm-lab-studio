import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { RotatingBadge } from "@/components/ui/rotating-badge";
import { CaseStudyCard, ServiceCard } from "@/components/cards";
import { CtaBanner } from "@/components/cta-banner";
import { getCaseStudies, getServices } from "@/lib/content";

const steps = [
  { name: "Discover", text: "Memahami tujuan bisnis, pengguna, dan batasan proyek." },
  { name: "Design", text: "Merancang alur dan antarmuka, lalu mengujinya dengan prototipe." },
  { name: "Build", text: "Membangun dengan kode modular, cepat, dan aksesibel." },
  { name: "Launch & Support", text: "Merilis, memantau, dan terus menyempurnakan." },
];

export default function HomePage() {
  const [featured, ...rest] = getCaseStudies();
  return (
    <>
      <section className="mx-auto max-w-[1200px] px-4 pt-12 md:px-8 md:pt-20">
        <Reveal>
          <h1 className="display text-[clamp(2.5rem,8vw,7.5rem)] font-bold">
            Dirancang rapi, dibangun andal.
          </h1>
        </Reveal>
        <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal delay={0.1} className="max-w-md">
            <p className="text-lg text-muted">
              Studio desain & teknologi untuk produk digital yang siap tumbuh. Kami merancang dan membangun website, web
              app, dan aplikasi mobile yang cepat, rapi, dan mudah dikembangkan.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact">Diskusikan Proyek</ButtonLink>
              <ButtonLink href="/works" variant="secondary" arrow={false}>Lihat Karya</ButtonLink>
            </div>
          </Reveal>
          <RotatingBadge />
        </div>
        <Reveal delay={0.2}>
          <div className="mt-12 grid aspect-[16/9] place-items-center rounded-[var(--radius-card)] bg-surface text-sm text-muted">
            [TBD: visual hero 2400×1350]
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="layanan" className="mx-auto mt-24 max-w-[1200px] px-4 md:mt-32 md:px-8">
        <SectionHeading id="layanan" eyebrow="Layanan" title="Layanan kami" />
        <div className="grid gap-6 md:grid-cols-2">
          {getServices().map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.06}>
              <ServiceCard service={s} index={i} />
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="karya" className="mx-auto mt-24 max-w-[1200px] px-4 md:mt-32 md:px-8">
        <SectionHeading id="karya" eyebrow="Karya" title="Karya pilihan" />
        <div className="grid gap-10 md:grid-cols-2">
          {featured && (
            <Reveal className="md:col-span-2">
              <CaseStudyCard study={featured} large />
            </Reveal>
          )}
          {rest.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.06}>
              <CaseStudyCard study={c} />
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="proses" className="mx-auto mt-24 max-w-[1200px] px-4 md:mt-32 md:px-8">
        <SectionHeading id="proses" eyebrow="Proses" title="Cara kami bekerja" />
        <ol className="grid gap-8 md:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.name} className="border-t border-ink pt-6">
              <span className="eyebrow">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-xl font-semibold">{s.name}</h3>
              <p className="mt-2 text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-24 md:mt-32">
        <CtaBanner />
      </div>
    </>
  );
}
