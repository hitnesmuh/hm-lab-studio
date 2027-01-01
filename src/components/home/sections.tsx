import Image from "next/image";
import Link from "next/link";
import { ButtonLink, Chevron } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { LogoMark } from "@/components/logo";
import type { CaseStudy, Service } from "@/lib/content";
import { ProjectCard } from "@/components/page-sections";
import { PointerParallax } from "@/components/ui/pointer-parallax";
import { tools } from "@/content/tools";
import { site } from "@/lib/site";
import type { PublishedTestimonial } from "@/lib/content/testimonials";
import heroWaves from "../../../public/images/home/hero-waves.webp";
import servicesImage from "../../../public/images/home/services.jpg";

const container = "mx-auto max-w-[1240px] px-4 md:px-6 xl:px-0";

/** Hero: panggung 3D portofolio — mockup utama + kartu proyek melayang (parallax kursor & scroll). */
export function HomeHero({ studies }: { studies: CaseStudy[] }) {
  const withCover = studies.filter((s) => s.cover);
  const [main, left, right] = withCover;
  return (
    <PointerParallax as="section" className="relative -mt-[72px] overflow-x-clip pb-16 pt-[120px] md:-mt-[92px] md:pb-24 md:pt-[140px]">
      {/* Cahaya aksen + gelombang dekoratif (bukan konten). */}
      <div aria-hidden="true" className="layer pointer-events-none absolute left-1/2 top-[38%] size-[760px] -translate-x-1/2 rounded-full glow [--glow:40%] [--depth:-30px] md:size-[1000px]" />
      <div
        aria-hidden="true"
        style={{ backgroundImage: `url(${heroWaves.src})` }}
        className="drift pointer-events-none absolute left-1/2 top-1/2 aspect-[522/370] w-[1495px] max-w-none -translate-x-1/2 -translate-y-1/2 bg-contain bg-center bg-no-repeat opacity-50 mix-blend-difference [mask-image:radial-gradient(closest-side,black_55%,transparent)] dark:mix-blend-screen"
      />
      <div className={`${container} relative`}>
        <div className="text-center">
          <h1>
            <span className="rise eyebrow mb-5 block [--d:0s]">Software House &amp; Studio UI/UX di Bandung</span>{" "}
            <span className="rise-solid display block text-[clamp(2.5rem,7vw,6rem)] font-bold leading-[1.05] [--d:0.05s]">
              Dirancang rapi,
              <br />
              dibangun <span className="marker">andal.</span>
            </span>
          </h1>
          <p className="rise mx-auto mt-6 max-w-2xl text-muted [--d:0.15s] md:text-lg">
            Website, web app, dan aplikasi mobile untuk bisnis, startup, dan instansi. Satu tim menangani riset, desain,
            hingga rilis.
          </p>
          <div className="rise mt-10 flex flex-wrap items-center justify-center gap-2 [--d:0.25s]">
            <ButtonLink href="/contact" size="lg" variant="accent">Konsultasikan Proyek</ButtonLink>
            <ButtonLink href="/works" size="lg" variant="ghost">Lihat Portofolio</ButtonLink>
          </div>
          <p className="rise mt-4 text-xs text-muted [--d:0.3s] md:text-sm">Balasan dalam {site.replyTime} · Tanpa komitmen</p>
        </div>

        {main && (
          <div className="rise-solid relative mx-auto mt-12 max-w-[1000px] [--d:0.2s] md:mt-14">
            {/* Kartu samping (desktop) — kedalaman berbeda untuk efek 3D. */}
            {left && (
              <div aria-hidden="true" className="layer absolute -left-6 top-10 hidden w-[34%] [--depth:-26px] md:block lg:-left-24">
                <div className="parallax [--p:50px]">
                  <div className="float overflow-hidden rounded-[18px] border border-line shadow-2xl [transform:perspective(1200px)_rotateY(18deg)_rotateZ(-4deg)] [animation-delay:-2s]">
                    <Image src={left.cover!} alt="" width={1200} height={780} sizes="340px" className="block h-auto w-full" />
                  </div>
                </div>
              </div>
            )}
            {right && (
              <div aria-hidden="true" className="layer absolute -right-6 top-24 hidden w-[34%] [--depth:-34px] md:block lg:-right-24">
                <div className="parallax [--p:70px]">
                  <div className="float overflow-hidden rounded-[18px] border border-line shadow-2xl [transform:perspective(1200px)_rotateY(-18deg)_rotateZ(4deg)] [animation-delay:-4s]">
                    <Image src={right.cover!} alt="" width={1200} height={780} sizes="340px" className="block h-auto w-full" />
                  </div>
                </div>
              </div>
            )}
            {/* Mockup utama */}
            <div className="layer relative z-10 mx-auto w-full md:w-[70%] [--depth:14px]">
              <Link href={`/works/${main.slug}`} className="group block">
                <div className="overflow-hidden rounded-t-[20px] border-[8px] border-b-[14px] border-[#0A0E1A] bg-[#0A0E1A] shadow-[0_40px_80px_-30px_rgb(10_14_26/0.6)] md:rounded-t-[28px] md:border-[12px] md:border-b-[20px]">
                  <Image
                    src={main.cover!}
                    alt={`Tampilan ${main.title} oleh ${main.client}`}
                    width={1200}
                    height={780}
                    priority
                    sizes="(min-width: 768px) 700px, calc(100vw - 32px)"
                    className="block h-auto w-full transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
                </div>
                <div className="mx-auto h-3 w-[112%] -translate-x-[5.4%] rounded-b-[14px] bg-gradient-to-b from-[#2a2f3d] to-[#0A0E1A]" aria-hidden="true" />
                <p className="mt-4 text-center text-sm text-muted">
                  Studi kasus: <span className="font-semibold text-ink group-hover:underline">{main.title} — {main.client}</span>
                </p>
              </Link>
            </div>
          </div>
        )}
      </div>
    </PointerParallax>
  );
}

/** Dinding portofolio 3D: dua baris cover yang bergerak berlawanan arah di bidang miring. */
export function HomeShowcase({ studies }: { studies: CaseStudy[] }) {
  const covers = studies.filter((s) => s.cover);
  const rows = [covers.slice(0, Math.ceil(covers.length / 2)), covers.slice(Math.ceil(covers.length / 2))];
  return (
    <section aria-label="Cuplikan portofolio" className="relative mt-8 h-[300px] overflow-hidden md:h-[460px]">
      <div aria-hidden="true" className="wall-3d absolute inset-x-[-10%] top-6 flex flex-col gap-4 md:top-10 md:gap-6">
        {rows.map((row, r) => (
          <div key={r} className={`flex w-max gap-4 motion-reduce:animate-none md:gap-6 ${r === 0 ? "animate-marquee" : "animate-marquee [animation-direction:reverse]"}`}>
            {[0, 1].map((copy) =>
              row.map((s) => (
                <div key={`${copy}-${s.slug}`} className="w-[240px] shrink-0 overflow-hidden rounded-[14px] border border-line bg-surface md:w-[360px]">
                  <Image src={s.cover!} alt="" width={1200} height={780} sizes="(min-width: 768px) 360px, 240px" className="block h-auto w-full" />
                </div>
              )),
            )}
          </div>
        ))}
      </div>
      {/* Pudar di tepi atas/bawah agar menyatu dengan latar. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(var(--color-bg),transparent_22%,transparent_78%,var(--color-bg))]" />
    </section>
  );
}

/** Bukti sosial: klien & fakta yang terverifikasi dari portofolio (tanpa angka karangan). */
export function HomeProof({ studies }: { studies: CaseStudy[] }) {
  const clients = [...new Set(studies.map((s) => s.client))];
  const facts = [
    { value: "2020", label: "Berdiri di Bandung" },
    { value: String(studies.length), label: "Proyek di portofolio" },
    { value: "4", label: "Layanan, satu tim" },
  ];
  return (
    <section aria-labelledby="dipercaya" className={`${container} mt-16 md:mt-24`}>
      <Reveal className="grid gap-8 rounded-[24px] border border-line bg-surface p-6 md:grid-cols-[1.4fr_1fr] md:items-center md:p-10">
        <div>
          <h2 id="dipercaya" className="eyebrow">Dipercaya oleh</h2>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
            {clients.map((c, i) => (
              <Reveal as="li" key={c} delay={0.1 + i * 0.06} className="display text-lg font-bold text-muted md:text-xl">
                {c}
              </Reveal>
            ))}
          </ul>
        </div>
        <dl className="grid grid-cols-3 gap-4 md:border-l md:border-line md:pl-10">
          {facts.map((f, i) => (
            <Reveal key={f.label} delay={0.15 + i * 0.08} className="flex flex-col-reverse">
              <dt className="mt-1 text-xs text-muted md:text-sm">{f.label}</dt>
              <dd className="display text-3xl font-bold md:text-4xl">{f.value}</dd>
            </Reveal>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}

const pillars = [
  "Desain dan engineering dalam satu alur kerja",
  "Komunikasi transparan di setiap tahap",
  "Standar performa, keamanan, dan aksesibilitas",
];

export function HomeAbout() {
  return (
    <section aria-labelledby="siapa-kami" className={`${container} mt-24 md:mt-[120px]`}>
      <div className="flex flex-col items-center gap-10 md:flex-row md:justify-between">
        <Reveal variant="left" className="w-full max-w-[480px]">
          <div className="group grid aspect-[16/9] w-full place-items-center md:aspect-square rounded-[20px] border border-line bg-surface">
            <LogoMark className="w-3/5 transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />
          </div>
        </Reveal>
        <Reveal variant="right" delay={0.1} className="max-w-[653px]">
          <p className="eyebrow">Siapa kami</p>
          <h2 id="siapa-kami" className="display mt-3 text-3xl font-bold md:text-5xl md:leading-[1.2]">
            Satu tim, <span className="text-muted">dari ide sampai rilis.</span>
          </h2>
          <p className="mt-4 text-muted md:text-lg">
            Banyak proyek digital tersendat bukan karena idenya, tetapi karena desain dan development berjalan
            sendiri-sendiri. Di HITS Digital Studio, desainer dan engineer bekerja dalam satu alur sejak hari pertama, sehingga
            yang Anda setujui di desain adalah yang benar-benar dirilis.
          </p>
          <ul className="mt-6 space-y-3">
            {pillars.map((p, i) => (
              <Reveal as="li" key={p} delay={0.2 + i * 0.08} className="flex items-start gap-3 font-medium">
                <CheckIcon />
                {p}
              </Reveal>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-2">
            <ButtonLink href="/contact" size="lg" variant="accent">Konsultasikan Proyek</ButtonLink>
            <ButtonLink href="/about" size="lg" variant="ghost">Kenali Kami</ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function CheckIcon() {
  return (
    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent text-on-accent" aria-hidden="true">
      <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="3">
        <path d="m5 12 5 5 9-10" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export function HomeProjects({ studies }: { studies: CaseStudy[] }) {
  return (
    <section aria-labelledby="karya-terbaru" className={`${container} mt-24 md:mt-[120px]`}>
      <SectionHeading
        id="karya-terbaru"
        eyebrow="Studi kasus"
        title="Karya"
        accent="Terbaru"
        description="Dari sistem internal perusahaan, e-commerce, hingga layanan publik pemerintah daerah. Lihat bagaimana masalah nyata kami terjemahkan menjadi produk yang siap dipakai."
        actions={<ButtonLink href="/works" variant="secondary">Lihat Semua Karya</ButtonLink>}
      />
      <div className="grid gap-5 md:grid-cols-3">
        {studies.map((s, i) => (
          <Reveal key={s.slug} delay={(i % 3) * 0.1} className={i === 0 ? "md:col-span-2 md:row-span-2" : ""}>
            <ProjectCard study={s} featured={i === 0} />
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
          eyebrow="Layanan"
          title="Layanan Inti"
          accent="Kami"
          description="Baru punya ide, perlu redesign, atau siap mengembangkan sistem? Pilih layanan yang pas dengan tahap produk Anda."
        />
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start">
          <Reveal variant="left" className="overflow-hidden rounded-[24px] lg:w-[627px] lg:shrink-0">
            <Image
              src={servicesImage}
              alt="Tim merancang wireframe di atas kertas"
              sizes="(min-width: 1024px) 627px, 110vw"
              className="h-[240px] w-full object-cover transition-transform duration-700 hover:scale-105 motion-reduce:transition-none md:h-[336px]"
            />
          </Reveal>
          <Reveal variant="right" delay={0.1} className="flex flex-1 flex-col gap-4">
            {services.map((s, i) => (
              <details key={s.slug} name="layanan" open={i === 0} className="group rounded-[20px] border border-transparent bg-surface px-6 py-5 transition-colors hover:border-line open:border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold [&::-webkit-details-marker]:hidden">
                  {s.name}
                  <Chevron className="size-5 rotate-90 transition-transform duration-200 group-open:-rotate-90 motion-reduce:transition-none" />
                </summary>
                <div className="details-body">
                  <p className="mt-2 text-xs leading-[18px] md:text-sm">{s.summary} {s.problem}</p>
                  <Link href={`/services/${s.slug}`} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold hover:underline">
                    Pelajari layanan {s.name} <Chevron className="size-4" />
                  </Link>
                </div>
              </details>
            ))}
          </Reveal>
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

const steps = [
  {
    title: "Discovery",
    text: "Kami pelajari tujuan bisnis, pengguna, dan batasan Anda, lalu menyusun scope dan penawaran yang jelas sebelum pekerjaan dimulai.",
  },
  {
    title: "Desain UI/UX",
    text: "Wireframe dan prototipe interaktif yang bisa Anda uji dan beri masukan sebelum development berjalan.",
  },
  {
    title: "Development",
    text: "Engineering modern dengan fokus pada performa, keamanan, dan aksesibilitas. Progres dibagikan secara berkala.",
  },
  {
    title: "Rilis & Dukungan",
    text: "Peluncuran ke production, masa garansi perbaikan bug sesuai kesepakatan, dan opsi maintenance berkelanjutan.",
  },
];

export function HomeProcess() {
  return (
    <section aria-labelledby="cara-kerja" className={`${container} mt-24 md:mt-[120px]`}>
      <SectionHeading
        id="cara-kerja"
        eyebrow="Cara kami bekerja"
        title="Proses yang Jelas,"
        accent="Tanpa Kejutan"
        description="Anda tahu apa yang dikerjakan, kapan, dan kenapa, di setiap tahap."
      />
      <ol className="grid gap-5 md:grid-cols-4">
        {steps.map((st, i) => (
          <Reveal
            as="li"
            key={st.title}
            delay={i * 0.12}
            className="group relative rounded-[20px] border border-line bg-surface p-6 transition-colors duration-300 hover:-translate-y-1 hover:bg-ink hover:text-on-ink"
          >
            <span className="display text-4xl font-bold text-muted transition-colors duration-300 group-hover:text-on-ink/60">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-6 text-lg font-bold">{st.title}</h3>
            <p className="mt-2 text-sm text-muted transition-colors duration-300 group-hover:text-on-ink/75">{st.text}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

/** Testimoni: hanya yang sudah disetujui klien. Tanpa data, section tidak dirender sama sekali. */
export function HomeTestimonials({ items }: { items: PublishedTestimonial[] }) {
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="kata-klien" className={`${container} mt-24 md:mt-[120px]`}>
      <SectionHeading id="kata-klien" eyebrow="Testimoni" title="Kata" accent="Klien Kami" />
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map((t, i) => (
          <Reveal as="li" key={t.caseStudy} delay={(i % 3) * 0.1} className="h-full">
            <figure className="flex h-full flex-col rounded-[20px] border border-line bg-surface p-6 md:p-8">
              <span aria-hidden="true" className="display text-5xl leading-none font-bold text-muted">
                &ldquo;
              </span>
              <blockquote className="mt-2 flex-1 text-base leading-relaxed md:text-lg">
                <p>{t.quote}</p>
              </blockquote>
              <figcaption className="mt-6 border-t border-line pt-4 text-sm">
                <span className="block font-bold">{t.client}</span>
                <Link
                  href={`/works/${t.caseStudy}`}
                  className="mt-2 block font-medium underline underline-offset-4 hover:text-muted"
                >
                  Lihat studi kasus<span className="sr-only"> {t.client}</span>
                </Link>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
