import type { Metadata } from "next";
import { CtaBanner } from "@/components/cta-banner";
import { LogoMark } from "@/components/logo";
import { ButtonLink, DeviceMockup, PageHero, TwoTone, container } from "@/components/page-sections";
import { Reveal } from "@/components/ui/reveal";
import Image from "next/image";
import splashWaves from "../../../public/images/about/about-hero-screen-brand-waves-1802x1008.svg";
import compositionLight from "../../../public/images/about/about-visimisi-brand-composition-light-960x960.svg";
import compositionDark from "../../../public/images/about/about-visimisi-brand-composition-dark-960x960.svg";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description: "Kenali tim, nilai, dan cara kerja HM Lab Studio dalam merancang dan membangun produk digital.",
  alternates: { canonical: "/about" },
};

const missions = [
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

const values = [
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

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Di balik setiap produk hebat,"
        accent="ada tim yang solid."
        description="Di HM Lab Studio, kami memadukan desain, teknologi, dan kolaborasi untuk membangun produk digital yang berarti."
        actions={
          <>
            <ButtonLink href="#tim" size="lg">Temui Tim</ButtonLink>
            <ButtonLink href="#nilai" size="lg" variant="ghost">Nilai-Nilai Kami</ButtonLink>
          </>
        }
      >
        <DeviceMockup>
          {/* Layar splash identitas: selalu gelap (ink) di kedua tema, seperti bezel. */}
          <div
            role="img"
            aria-label="Layar splash identitas HM Lab Studio: monogram HM dan wordmark"
            className="absolute inset-0 grid place-items-center bg-[#0A0E1A] text-[#FFFFFF]"
          >
            <Image src={splashWaves} alt="" fill priority sizes="(min-width: 901px) 877px, 100vw" className="object-cover" />
            <div className="relative flex flex-col items-center gap-3 md:gap-6">
              <LogoMark className="h-auto w-[30vw] max-w-[220px]" />
              <span className="pl-[0.3em] text-xs font-semibold uppercase tracking-[0.3em] md:text-lg">HM Lab Studio</span>
            </div>
          </div>
        </DeviceMockup>
      </PageHero>

      <section aria-labelledby="latar-belakang" className={`${container} mt-16 md:mt-[120px]`}>
        <div className="flex flex-col items-center gap-10 md:flex-row md:justify-between">
          <Reveal className="w-full max-w-[480px]">
            <div className="grid aspect-square w-full place-items-center rounded-[20px] border border-line bg-surface">
              <LogoMark className="w-3/5" />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="max-w-[653px]">
            <h2 id="latar-belakang" className="display text-3xl font-bold md:text-5xl md:leading-[1.5]">
              <TwoTone title="Latar Belakang" accent="Studio" />
            </h2>
            <p className="mt-2 text-muted md:text-lg">
              Berdiri sejak 03 Mei 2020, HM Lab Studio lahir dari dorongan untuk menjembatani ketelitian rekayasa
              teknologi dan ketajaman desain visual dalam satu alur kerja yang terarah. Banyak bisnis dan tim produk
              membutuhkan kehadiran digital yang tidak hanya menarik secara estetika, tetapi juga kokoh secara struktur,
              mudah diakses, dan mampu tumbuh mengikuti kebutuhan operasional.
            </p>
            <p className="mt-4 text-muted md:text-lg">
              Melalui pendekatan kolaboratif dan eksperimental yang rapi, HM Lab Studio membantu menerjemahkan ide serta
              kompleksitas proses menjadi solusi digital yang fungsional, jelas, dan berdampak nyata.
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="visi-misi" className={`${container} mt-24 md:mt-[120px]`}>
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-[653px]">
            <h2 id="visi-misi" className="display text-3xl font-bold md:text-5xl md:leading-[1.5]">
              <TwoTone title="Visi &" accent="Misi" />
            </h2>
            <p className="mt-2 text-muted md:text-lg">
              Menjadi studio kreatif dan teknologi pilihan yang menghadirkan solusi digital berstandar tinggi—memadukan
              desain presisi, rekayasa andal, dan pengalaman pengguna yang bermakna bagi pertumbuhan jangka panjang klien.
            </p>
            <ol className="mt-6 space-y-4">
              {missions.map((m, i) => (
                <li key={m.title} className="flex gap-4">
                  <span className="display text-sm font-bold text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-semibold">{m.title}</h3>
                    <p className="mt-1 text-muted">{m.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="relative aspect-square w-full max-w-[480px] overflow-hidden rounded-[20px] border border-line bg-surface">
            <Image src={compositionLight} alt="" fill sizes="(min-width: 768px) 480px, 100vw" className="object-cover dark:hidden" />
            <Image src={compositionDark} alt="" fill sizes="(min-width: 768px) 480px, 100vw" className="hidden object-cover dark:block" />
          </div>
        </div>
      </section>

      <section aria-labelledby="nilai" id="nilai" className={`${container} mt-24 scroll-mt-28 md:mt-[120px]`}>
        <div className="text-center">
          <h2 id="nilai-judul" className="display text-3xl font-bold md:text-5xl md:leading-[1.5]">
            <TwoTone title="Nilai-Nilai" accent="Inti" />
          </h2>
          <p className="mt-2 text-muted md:text-lg">Nilai yang kami pegang di setiap proyek.</p>
        </div>
        <ul className="mt-10 grid gap-8 sm:grid-cols-3 md:gap-5">
          {values.map((v) => (
            <li key={v.name} className="flex flex-col items-center gap-5 text-center">
              <span className="grid size-20 place-items-center rounded-2xl border border-line bg-surface/60 backdrop-blur">
                <svg viewBox="0 0 24 24" className="size-10" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d={v.icon} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div>
                <h3 className="font-semibold">{v.name}</h3>
                <p className="mt-1 text-sm text-muted">{v.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="tim" id="tim" className={`${container} mt-24 scroll-mt-28 md:mt-[120px]`}>
        <div className="text-center">
          <h2 className="display text-3xl font-bold md:text-5xl md:leading-[1.5]">
            <TwoTone title="Kenalkan" accent="Tim Kami" />
          </h2>
          <p className="mt-2 text-muted md:text-lg">Desainer dan engineer yang bekerja dalam satu tim dari awal sampai rilis.</p>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-4">
          {[1, 2, 3, 4].map((n) => (
            <li key={n}>
              <div className="grid aspect-square place-items-center rounded-[16px] bg-surface text-sm text-muted">[TBD: foto 1:1]</div>
              <p className="mt-3 font-bold">[TBD: Nama]</p>
              <p className="text-sm text-muted">[TBD: Peran]</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-24 md:mt-[120px]">
        <CtaBanner title="Ingin bekerja sama atau bergabung?" />
      </div>
    </>
  );
}
