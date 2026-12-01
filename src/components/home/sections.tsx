import Image from "next/image";
import Link from "next/link";
import { ButtonLink, Chevron } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { LogoMark } from "@/components/logo";
import { getService, type CaseStudy, type Service } from "@/lib/content";
import { tools } from "@/content/tools";
import heroWaves from "../../../public/images/home/hero-waves.png";
import servicesImage from "../../../public/images/home/services.jpg";

const container = "mx-auto max-w-[1240px] px-4 md:px-0";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden pb-[110px] pt-4 md:pb-[134px]">
      <Image
        src={heroWaves}
        alt=""
        priority
        className="pointer-events-none absolute left-1/2 top-1/2 h-auto w-[1495px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-60 mix-blend-difference dark:mix-blend-screen"
      />
      <div className={container}>
        <div className="relative rounded-[24px] border border-line bg-surface/60 px-4 pt-14 backdrop-blur-[10px] md:rounded-[40px] md:px-16 md:pt-24">
          <div className="text-center">
            <h1 className="display text-[clamp(2.25rem,5.5vw,4.5rem)] font-bold leading-[1.15] md:leading-[1.45]">
              Dirancang rapi, <span className="text-muted">dibangun andal.</span>
            </h1>
            <p className="mx-auto mt-2 max-w-3xl text-muted md:text-lg">
              Studio desain & teknologi untuk produk digital yang siap tumbuh: UI/UX Design, Website, Web App, dan Mobile
              Development.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2 md:mt-12">
            <ButtonLink href="/contact" size="lg">Mulai Proyek Anda</ButtonLink>
            <ButtonLink href="/works" size="lg" variant="ghost">Lihat Karya Kami</ButtonLink>
          </div>
          <div className="relative mx-auto -mb-[110px] mt-12 aspect-[901/504] w-full max-w-[901px] md:-mb-[134px] md:mt-14">
            {/* Bezel perangkat selalu gelap (ink #0A0E1A dari palet) di kedua tema. */}
            <div className="grid size-full place-items-center rounded-t-[20px] border-[8px] border-b-0 border-[#0A0E1A] bg-bg text-center text-sm text-muted ring-1 ring-line md:rounded-t-[28px] md:border-[12px]">
              [TBD: mockup perangkat 901×504 dengan proyek HM Lab]
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeAbout() {
  return (
    <section aria-labelledby="siapa-kami" className={`${container} mt-16 md:mt-[120px]`}>
      <div className="flex flex-col items-center gap-10 md:flex-row md:justify-between">
        <Reveal className="w-full max-w-[480px]">
          <div className="grid aspect-square w-full place-items-center rounded-[20px] border border-line bg-surface">
            <LogoMark className="w-3/5" />
          </div>
        </Reveal>
        <Reveal delay={0.1} className="max-w-[653px]">
          <h2 id="siapa-kami" className="display text-3xl font-bold md:text-5xl md:leading-[1.5]">
            Siapa <span className="text-muted">Kami?</span>
          </h2>
          <p className="mt-2 text-muted md:text-lg">
            HM Lab Studio adalah tim desainer dan engineer yang merancang dan membangun produk digital: UI/UX, website,
            web app, dan aplikasi mobile. Kami percaya produk yang bagus lahir dari kolaborasi, proses yang transparan,
            dan perhatian pada detail.
          </p>
          <div className="mt-10 flex flex-wrap gap-2 md:mt-12">
            <ButtonLink href="/contact" size="lg">Mulai Proyek Anda</ButtonLink>
            <ButtonLink href="/about" size="lg" variant="ghost">Lihat Lebih Lanjut</ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ProjectCard({ study }: { study: CaseStudy }) {
  const category = study.services.map((s) => getService(s)?.name).join(" · ");
  return (
    <Link
      href={`/works/${study.slug}`}
      className="group flex flex-col gap-4 rounded-[24px] bg-surface pb-4 transition duration-250 hover:-translate-y-1 motion-reduce:hover:translate-y-0"
    >
      <div className="grid h-[260px] place-items-center overflow-hidden rounded-t-[16px] bg-line text-sm text-muted">
        <span className="transition duration-250 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100">
          [TBD: cover {study.slug}]
        </span>
      </div>
      <div className="flex min-w-0 flex-col gap-0.5 px-4">
        <p className="text-sm text-muted">{category}</p>
        <h3 className="truncate text-xl font-bold">{study.title}</h3>
      </div>
    </Link>
  );
}

export function HomeProjects({ studies }: { studies: CaseStudy[] }) {
  return (
    <section aria-labelledby="karya-terbaru" className={`${container} mt-24 md:mt-[120px]`}>
      <SectionHeading
        id="karya-terbaru"
        title="Karya"
        accent="Terbaru"
        description="Pilihan proyek yang menampilkan keahlian dan hasil kerja kami."
        actions={
          <>
            <ButtonLink href="/contact">Mulai Proyek Anda</ButtonLink>
            <ButtonLink href="/works" variant="ghost">Lihat Semua Karya</ButtonLink>
          </>
        }
      />
      <div className="grid gap-5 md:grid-cols-3">
        {studies.map((s, i) => (
          <Reveal key={s.slug} delay={i * 0.06}>
            <ProjectCard study={s} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function HomeServices({ services }: { services: Service[] }) {
  return (
    <section aria-labelledby="layanan-inti" className="mt-24 md:mt-[120px]">
      <div className={container}>
        <SectionHeading
          id="layanan-inti"
          title="Layanan Inti"
          accent="Kami"
          description="Dari desain hingga rilis, kami membangun teknologi yang sesuai dengan kebutuhan Anda."
        />
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start">
          <Image
            src={servicesImage}
            alt="Tim merancang wireframe di atas kertas"
            sizes="(min-width: 1024px) 627px, 100vw"
            className="h-[240px] w-full rounded-[24px] object-cover md:h-[336px] lg:w-[627px] lg:shrink-0"
          />
          <div className="flex flex-1 flex-col gap-4">
            {services.map((s, i) => (
              <details key={s.slug} name="layanan" open={i === 0} className="group rounded-[20px] bg-surface px-6 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold [&::-webkit-details-marker]:hidden">
                  {s.name}
                  <Chevron className="size-5 rotate-90 transition-transform duration-200 group-open:-rotate-90 motion-reduce:transition-none" />
                </summary>
                <p className="mt-2 text-xs leading-[18px] md:text-sm">{s.summary} {s.problem}</p>
                <Link href={`/services/${s.slug}`} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold hover:underline">
                  Pelajari layanan <Chevron className="size-4" />
                </Link>
              </details>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 overflow-hidden" aria-label="Teknologi yang kami pakai" role="region">
        <div className="flex w-max animate-marquee gap-4 motion-reduce:animate-none">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex gap-4" aria-hidden={copy === 1 ? true : undefined}>
              {tools.map((t) => (
                <li key={t.name} className="flex items-center gap-2 rounded-full bg-surface px-3 py-2">
                  <Image src={t.icon} alt="" width={24} height={24} className="size-6 object-contain" />
                  <span className="whitespace-nowrap text-xs font-medium">{t.name}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
