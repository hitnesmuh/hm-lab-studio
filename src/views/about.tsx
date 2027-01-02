import type { Metadata } from "next";
import { CtaBanner } from "@/components/cta-banner";
import { LogoMark } from "@/components/logo";
import { ButtonLink, HeroSplit, TiltFrame, TwoTone, container } from "@/components/page-sections";
import { getCaseStudies, getServices } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import Image from "next/image";
import splashWaves from "../../public/images/about/about-hero-screen-brand-waves-1802x1008.svg";
import compositionLight from "../../public/images/about/about-visimisi-brand-composition-light-960x960.svg";
import compositionDark from "../../public/images/about/about-visimisi-brand-composition-dark-960x960.svg";
import { Breadcrumbs } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import { lp, type Locale } from "@/i18n/config";

const missionsId = [
  {
    title: "Menghadirkan Produk Digital yang Fungsional & Berkelanjutan",
    text: "Merancang dan membangun antarmuka, sistem, serta pengalaman digital yang intuitif, responsif, dan terukur untuk menjawab tantangan bisnis nyata.",
  },
  {
    title: "Menjaga Kualitas Desain & Standar Teknis",
    text: "Menggabungkan estetika visual yang bersih dan konsisten dengan praktik pengembangan modern, performa yang optimal, serta fondasi keamanan dan aksesibilitas yang kuat.",
  },
  {
    title: "Membangun Kolaborasi yang Transparan & Adaptif",
    text: "Bekerja sebagai mitra strategis yang komunikatif, iteratif, dan terstruktur dari tahap perancangan hingga peluncuran agar setiap keputusan selaras dengan tujuan pengguna dan bisnis.",
  },
];

const valuesId = [
  {
    name: "Craft",
    text: "Detail kecil menentukan kualitas. Kami merawat setiap piksel dan setiap baris kode.",
    icon: "M4 20l4-1 11-11-3-3L5 16l-1 4Zm10-13 3 3",
  },
  {
    name: "Clarity",
    text: "Komunikasi jelas, progres terlihat setiap minggu, tanpa jargon.",
    icon: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  },
  {
    name: "Ownership",
    text: "Kami memperlakukan produk klien seperti produk kami sendiri.",
    icon: "M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4Zm-3 9 2 2 4-4",
  },
];

const icons = valuesId.map((v) => v.icon);

const copy = {
  id: {
    metaTitle: "Tentang Kami, Sejak 2020 di Bandung",
    metaDescription:
      "HITS Digital Studio berdiri sejak 2020 di Bandung. Kenali visi, nilai, dan cara kerja tim desain dan engineering kami dalam membangun produk digital.",
    crumb: "Tentang",
    facts: (cases: number, services: number) => [
      { label: "Berdiri", value: "2020" },
      { label: "Studi kasus", value: `${cases} proyek` },
      { label: "Layanan", value: `${services} keahlian` },
    ],
    heroTitle: "Di balik setiap produk hebat, ada tim yang",
    heroHighlight: "solid.",
    heroBody:
      "Sejak 2020, HITS Digital Studio membantu bisnis dan instansi menerjemahkan proses yang rumit menjadi produk digital yang jelas, fungsional, dan berdampak nyata.",
    values: "Nilai-Nilai Kami",
    works: "Lihat Karya",
    splash: "Layar splash identitas HITS Digital Studio: mark HITS dan wordmark",
    factsLabel: "Fakta studio",
    since: "Sejak 03 Mei 2020",
    bgTitle: "Latar Belakang",
    bgAccent: "Studio",
    bg1: "Berdiri sejak 03 Mei 2020, HITS Digital Studio lahir dari dorongan untuk menjembatani ketelitian rekayasa teknologi dan ketajaman desain visual dalam satu alur kerja yang terarah. Banyak bisnis dan tim produk membutuhkan kehadiran digital yang tidak hanya menarik secara estetika, tetapi juga kokoh secara struktur, mudah diakses, dan mampu tumbuh mengikuti kebutuhan operasional.",
    bg2: "Melalui pendekatan kolaboratif dan eksperimental yang rapi, HITS Digital Studio membantu menerjemahkan ide serta kompleksitas proses menjadi solusi digital yang fungsional, jelas, dan berdampak nyata.",
    vmTitle: "Visi &",
    vmAccent: "Misi",
    vision:
      "Menjadi studio kreatif dan teknologi pilihan yang menghadirkan solusi digital berstandar tinggi—memadukan desain presisi, rekayasa andal, dan pengalaman pengguna yang bermakna bagi pertumbuhan jangka panjang klien.",
    missions: missionsId,
    valuesTitle: "Nilai-Nilai",
    valuesAccent: "Inti",
    valuesBody: "Prinsip yang menentukan cara kami bekerja dengan Anda di setiap proyek.",
    valueList: valuesId.map(({ name, text }) => ({ name, text })),
    cta: "Cocok dengan cara kerja kami? Mari mulai.",
  },
  en: {
    metaTitle: "About Us, Since 2020 in Bandung",
    metaDescription:
      "HITS Digital Studio was founded in 2020 in Bandung, Indonesia. Learn about the vision, values, and way of working of our design and engineering team.",
    crumb: "About",
    facts: (cases: number, services: number) => [
      { label: "Founded", value: "2020" },
      { label: "Case studies", value: `${cases} projects` },
      { label: "Services", value: `${services} disciplines` },
    ],
    heroTitle: "Behind every great product is a team that is",
    heroHighlight: "solid.",
    heroBody:
      "Since 2020, HITS Digital Studio has helped businesses and government agencies turn complex processes into digital products that are clear, functional, and make a real impact.",
    values: "Our Values",
    works: "View Work",
    splash: "HITS Digital Studio identity splash screen: HITS mark and wordmark",
    factsLabel: "Studio facts",
    since: "Since 3 May 2020",
    bgTitle: "Studio",
    bgAccent: "Background",
    bg1: "Founded on 3 May 2020, HITS Digital Studio grew out of a drive to bring engineering rigor and sharp visual design together in one focused workflow. Many businesses and product teams need a digital presence that is not only attractive, but also structurally sound, accessible, and able to grow with their operational needs.",
    bg2: "Through a collaborative, disciplined, and experimental approach, HITS Digital Studio helps turn ideas and complex processes into digital solutions that are functional, clear, and make a real impact.",
    vmTitle: "Vision &",
    vmAccent: "Mission",
    vision:
      "To be the creative and technology studio of choice for high-standard digital solutions—combining precise design, reliable engineering, and meaningful user experiences for our clients' long-term growth.",
    missions: [
      {
        title: "Deliver Functional & Sustainable Digital Products",
        text: "Design and build interfaces, systems, and digital experiences that are intuitive, responsive, and measurable, to answer real business challenges.",
      },
      {
        title: "Uphold Design Quality & Technical Standards",
        text: "Combine clean, consistent visual aesthetics with modern development practices, strong performance, and a solid foundation of security and accessibility.",
      },
      {
        title: "Build Transparent & Adaptive Collaboration",
        text: "Work as a communicative, iterative, and structured strategic partner from design through launch, so every decision stays aligned with user and business goals.",
      },
    ],
    valuesTitle: "Core",
    valuesAccent: "Values",
    valuesBody: "The principles that shape how we work with you on every project.",
    valueList: [
      { name: "Craft", text: "Small details define quality. We care for every pixel and every line of code." },
      { name: "Clarity", text: "Clear communication, progress you can see every week, no jargon." },
      { name: "Ownership", text: "We treat our clients' products as if they were our own." },
    ],
    cta: "Like the way we work? Let's get started.",
  },
} satisfies Record<Locale, unknown>;

export const aboutMetadata = (locale: Locale): Metadata =>
  pageMetadata({ title: copy[locale].metaTitle, description: copy[locale].metaDescription, path: "/about", locale });

export function AboutView({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const facts = c.facts(getCaseStudies().length, getServices().length);
  return (
    <>
      <Breadcrumbs locale={locale} items={[{ name: c.crumb, path: "/about" }]} />
      <HeroSplit
        title={c.heroTitle}
        highlight={c.heroHighlight}
        description={c.heroBody}
        actions={
          <>
            <ButtonLink href="#nilai" size="lg" variant="accent">{c.values}</ButtonLink>
            <ButtonLink href={lp(locale, "/works")} size="lg" variant="ghost">{c.works}</ButtonLink>
          </>
        }
        visual={
          <div className="relative mx-auto max-w-[560px] pb-10 md:pb-0">
            <TiltFrame>
              {/* Layar splash identitas: selalu gelap (ink) di kedua tema. */}
              <div
                role="img"
                aria-label={c.splash}
                className="relative grid aspect-[4/3] place-items-center bg-[#0A0E1A] text-[#FFFFFF]"
              >
                <Image src={splashWaves} alt="" fill priority sizes="(min-width: 768px) 560px, 110vw" className="object-cover" />
                <div className="relative flex flex-col items-center gap-3 md:gap-5">
                  <LogoMark className="h-[18vw] max-h-[110px] w-auto" />
                  <span className="pl-[0.3em] text-xs font-semibold uppercase tracking-[0.3em] md:text-base">HITS Digital Studio</span>
                </div>
              </div>
            </TiltFrame>
            {/* Fakta dari data situs (bukan metrik karangan). */}
            <ul className="pointer-events-none absolute inset-0" aria-label={c.factsLabel}>
              {facts.map((f, i) => (
                <li
                  key={f.label}
                  className={`layer absolute ${["-top-5 left-0 [--depth:-22px] md:-left-10", "right-0 top-1/3 [--depth:-34px] md:-right-10", "-bottom-2 left-8 [--depth:-28px] md:-bottom-8"][i]}`}
                >
                  <div className="float rounded-2xl border border-line bg-bg/90 px-4 py-3 shadow-xl backdrop-blur" style={{ animationDelay: `-${i * 1.5}s` }}>
                    <span className="block text-xs text-muted">{f.label}</span>
                    <span className="display block text-2xl font-bold">{f.value}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        }
      />

      <section aria-labelledby="latar-belakang" className={`${container} mt-16 md:mt-[120px]`}>
        <div className="flex flex-col items-center gap-10 md:flex-row md:justify-between">
          <Reveal variant="left" className="w-full max-w-[480px]">
            <div className="group grid aspect-square w-full place-items-center rounded-[20px] border border-line bg-surface">
              <LogoMark className="w-3/5 transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />
            </div>
          </Reveal>
          <Reveal variant="right" delay={0.1} className="max-w-[653px]">
            <p className="eyebrow">{c.since}</p>
            <h2 id="latar-belakang" className="display mt-3 text-3xl font-bold md:text-5xl md:leading-[1.5]">
              <TwoTone title={c.bgTitle} accent={c.bgAccent} />
            </h2>
            <p className="mt-2 text-muted md:text-lg">{c.bg1}</p>
            <p className="mt-4 text-muted md:text-lg">{c.bg2}</p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="visi-misi" className={`${container} mt-24 md:mt-[120px]`}>
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
          <Reveal variant="left" className="max-w-[653px]">
            <h2 id="visi-misi" className="display text-3xl font-bold md:text-5xl md:leading-[1.5]">
              <TwoTone title={c.vmTitle} accent={c.vmAccent} />
            </h2>
            <p className="mt-2 text-muted md:text-lg">{c.vision}</p>
            <ol className="mt-6 space-y-4">
              {c.missions.map((m, i) => (
                <Reveal as="li" key={m.title} delay={0.15 + i * 0.1} className="flex gap-4">
                  <span className="display text-sm font-bold text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-semibold">{m.title}</h3>
                    <p className="mt-1 text-muted">{m.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </Reveal>
          <Reveal variant="right" delay={0.1} className="relative aspect-square w-full max-w-[480px] overflow-hidden rounded-[20px] border border-line bg-surface">
            <Image src={compositionLight} alt="" fill sizes="(min-width: 768px) 480px, 100vw" className="object-cover dark:hidden" />
            <Image src={compositionDark} alt="" fill sizes="(min-width: 768px) 480px, 100vw" className="hidden object-cover dark:block" />
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="nilai-judul" id="nilai" className={`${container} mt-24 scroll-mt-28 md:mt-[120px]`}>
        <Reveal className="text-center">
          <h2 id="nilai-judul" className="display text-3xl font-bold md:text-5xl md:leading-[1.5]">
            <TwoTone title={c.valuesTitle} accent={c.valuesAccent} />
          </h2>
          <p className="mt-2 text-muted md:text-lg">{c.valuesBody}</p>
        </Reveal>
        <ul className="mt-10 grid gap-8 sm:grid-cols-3 md:gap-5">
          {c.valueList.map((v, i) => (
            <Reveal as="li" key={v.name} delay={i * 0.12} className="group flex flex-col items-center gap-5 text-center">
              <span className="grid size-20 place-items-center rounded-2xl border border-line bg-surface/60 backdrop-blur transition duration-300 group-hover:-translate-y-1 group-hover:bg-ink group-hover:text-on-ink motion-reduce:transition-none">
                <svg viewBox="0 0 24 24" className="size-10" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d={icons[i]} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div>
                <h3 className="font-semibold">{v.name}</h3>
                <p className="mt-1 text-sm text-muted">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      <div className="mt-24 md:mt-[120px]">
        <CtaBanner locale={locale} title={c.cta} />
      </div>
    </>
  );
}
