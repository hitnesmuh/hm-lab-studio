import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ButtonLink, Chevron } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { PointerParallax } from "@/components/ui/pointer-parallax";
import type { CaseStudy } from "@/lib/content";
import { lp, type Locale } from "@/i18n/config";
import { categoryLabel, ui } from "@/i18n/ui";

export const container = "mx-auto max-w-[1240px] px-4 md:px-6 xl:px-0";

/** Banner selebar layar yang naik ke belakang header sticky (tinggi header: 72px mobile, 92px desktop). */
const fullBleed = "relative -mt-[72px] overflow-hidden md:-mt-[92px]";

/** Judul dua nada: kata aksen memakai warna muted dari palet (pengganti hijau Figma). */
export function TwoTone({ title, accent }: { title: string; accent?: string }) {
  return (
    <>
      {title}
      {accent && <span className="text-muted"> {accent}</span>}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Hero per halaman: tiap halaman punya komposisi sendiri (Home punya   */
/* HomeHero 3D). Semua memakai satu <h1>: judul + highlight lime.       */
/* ------------------------------------------------------------------ */

type HeroText = {
  title: string;
  /** Frasa terakhir judul yang diberi highlight lime. */
  highlight?: string;
  description: string;
  actions?: ReactNode;
  note?: ReactNode;
  /** "md" untuk judul panjang. */
  size?: "lg" | "md";
};

function HeroHeading({ title, highlight, size = "lg", center = false }: Pick<HeroText, "title" | "highlight" | "size"> & { center?: boolean }) {
  return (
    <h1 className={center ? "text-center" : ""}>
      <span
        className={`rise-solid display block font-bold [--d:0.05s] ${
          size === "lg" ? "text-[clamp(2.25rem,4.4vw,4rem)] leading-[1.05]" : "text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.1]"
        }`}
      >
        {title}
        {highlight && (
          <>
            {" "}
            <span className="marker">{highlight}</span>
          </>
        )}
      </span>
    </h1>
  );
}

function HeroCopy({ description, actions, note, center = false }: Pick<HeroText, "description" | "actions" | "note"> & { center?: boolean }) {
  return (
    <>
      <p className={`rise mt-6 max-w-xl text-muted [--d:0.15s] md:text-lg ${center ? "mx-auto" : ""}`}>{description}</p>
      {actions && (
        <div className={`rise mt-10 flex flex-wrap items-center gap-2 [--d:0.25s] ${center ? "justify-center" : ""}`}>{actions}</div>
      )}
      {note && <p className="rise mt-4 text-xs text-muted [--d:0.3s] md:text-sm">{note}</p>}
    </>
  );
}

/** Split editorial: teks rata kiri, visual 3D di kanan (About, Services, detail layanan, Contact). */
export function HeroSplit({ visual, ...text }: HeroText & { visual: ReactNode }) {
  return (
    <PointerParallax as="section" className="relative overflow-x-clip pb-12 pt-10 md:pb-20 md:pt-16">
      <div aria-hidden="true" className="layer pointer-events-none absolute -bottom-24 right-[-20%] size-[420px] rounded-full glow [--glow:25%] [--depth:-30px] md:bottom-auto md:right-[-10%] md:top-[10%] md:size-[680px]" />
      <div className={`${container} relative grid items-center gap-12 md:grid-cols-[1.05fr_0.95fr] md:gap-10`}>
        <div>
          <HeroHeading {...text} />
          <HeroCopy {...text} />
        </div>
        <div className="rise-solid relative [--d:0.2s]">{visual}</div>
      </div>
    </PointerParallax>
  );
}

/** Banner gelap penuh dengan dinding cover 3D bergerak di belakang (Works). */
export function HeroDark({ covers, ...text }: HeroText & { covers: string[] }) {
  const rows = [covers.slice(0, Math.ceil(covers.length / 2)), covers.slice(Math.ceil(covers.length / 2))];
  return (
    <section data-theme="dark" className={`${fullBleed} bg-bg text-ink`}>
      <div className="relative">
        <div aria-hidden="true" className="wall-3d pointer-events-none absolute inset-x-[-15%] top-8 flex flex-col gap-4 opacity-45 md:top-4 md:gap-6">
          {rows.map((row, r) => (
            <div key={r} className={`flex w-max gap-4 motion-reduce:animate-none md:gap-6 ${r === 0 ? "animate-marquee" : "animate-marquee [animation-direction:reverse]"}`}>
              {[0, 1].map((copy) =>
                row.map((src, i) => (
                  <div key={`${copy}-${src}`} className="w-[220px] shrink-0 overflow-hidden rounded-[14px] border border-line md:w-[340px]">
                    {/* Kartu pertama yang langsung terlihat dimuat segera (elemen LCP halaman Karya). */}
                    <Image src={src} alt="" width={1200} height={780} sizes="(min-width: 768px) 340px, 220px"
                      loading={copy === 0 && i < 5 ? "eager" : "lazy"} fetchPriority={copy === 0 && i < 2 ? "high" : undefined}
                      className="block h-auto w-full" />
                  </div>
                )),
              )}
            </div>
          ))}
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-bg via-bg/85 to-bg/30" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-20 size-[520px] rounded-full glow [--glow:20%]" />
        <div className={`${container} relative flex min-h-[620px] flex-col justify-end pb-12 pt-48 md:min-h-[720px] md:pb-20`}>
          <HeroHeading {...text} />
          <HeroCopy {...text} />
        </div>
      </div>
    </section>
  );
}

/** Cover proyek penuh lebar ala sinematik + chip meta (detail studi kasus). */
export function HeroCover({ cover, coverAlt, meta, locale = "id", ...text }: HeroText & { cover?: string; coverAlt: string; meta: string[]; locale?: Locale }) {
  const card = ui[locale].card;
  return (
    <section data-theme="dark" className={`${fullBleed} bg-bg text-ink`}>
      <div className="relative">
        {cover ? (
          <Image src={cover} alt={coverAlt} fill priority sizes="100vw" className="scale-105 object-cover object-top" />
        ) : (
          // Belum ada cover: latar gelap dengan cahaya lime (tanpa teks placeholder).
          <div aria-hidden="true" className="absolute -right-20 -top-20 size-[520px] rounded-full glow [--glow:20%]" />
        )}
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-bg via-bg/80 to-bg/10" />
        <div className={`${container} relative flex min-h-[620px] flex-col justify-end pb-12 pt-48 md:min-h-[760px] md:pb-20`}>
          <Link href={lp(locale, "/works")} className="rise mb-6 inline-flex w-fit items-center gap-1 text-sm text-muted hover:text-ink hover:underline">
            {card.allWorks}
          </Link>
          <HeroHeading {...text} />
          <HeroCopy {...text} />
          <ul className="rise mt-8 flex flex-wrap gap-2 [--d:0.3s]" aria-label={card.projectInfo}>
            {meta.map((m) => (
              <li key={m} className="rounded-full border border-line bg-bg/60 px-3 py-1 text-xs font-medium backdrop-blur md:text-sm">{m}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Gambar dalam kartu miring 3D yang mengikuti kursor (untuk visual HeroSplit). */
export function TiltFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <PointerParallax className={className}>
      <div className="tilt group relative overflow-hidden rounded-[28px] border border-line bg-surface shadow-[0_40px_80px_-30px_rgb(10_14_26/0.55)]">
        {children}
        <span aria-hidden="true" className="tilt-glare pointer-events-none absolute inset-0" />
      </div>
    </PointerParallax>
  );
}

/** Blok gambar + teks berselang-seling (Figma: blok layanan di halaman Service). */
export function FeatureSplit({
  id,
  title,
  accent,
  intro,
  bullets,
  image,
  imageDark,
  imageAlt = "",
  placeholder,
  reverse = false,
  actions,
}: {
  id?: string;
  title: string;
  accent?: string;
  intro: string;
  bullets?: string[];
  image?: StaticImageData;
  /** Varian tema gelap; bila ada, `image` hanya tampil di tema terang. */
  imageDark?: StaticImageData;
  imageAlt?: string;
  placeholder?: string;
  reverse?: boolean;
  actions?: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className={container}>
      <div className={`flex flex-col gap-8 md:items-center md:gap-10 ${reverse ? "md:flex-row-reverse md:justify-between" : "md:flex-row"}`}>
        <Reveal
          variant={reverse ? "right" : "left"}
          className="group relative h-[260px] w-full shrink-0 overflow-hidden rounded-[20px] border border-line bg-surface md:h-[400px] md:w-[521px]"
        >
          {image ? (
            <>
              <Image
                src={image}
                alt={imageAlt}
                fill
                sizes="(min-width: 768px) 521px, 110vw"
                className={`object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none ${imageDark ? "dark:hidden" : ""}`}
              />
              {imageDark && (
                <Image
                  src={imageDark}
                  alt={imageAlt}
                  fill
                  sizes="(min-width: 768px) 521px, 110vw"
                  className="hidden object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none dark:block"
                />
              )}
            </>
          ) : (
            <div className="grid size-full place-items-center p-4 text-center text-sm text-muted">{placeholder}</div>
          )}
        </Reveal>
        <Reveal variant={reverse ? "left" : "right"} delay={0.1} className="max-w-[653px]">
          <h2 id={id} className="display text-3xl font-bold md:text-5xl md:leading-[1.5]">
            <TwoTone title={title} accent={accent} />
          </h2>
          <p className="mt-2 text-muted md:text-lg">{intro}</p>
          {bullets && (
            <ul className="mt-1 list-disc space-y-0.5 pl-7 text-muted md:text-lg">
              {bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
          {actions && <div className="mt-10 flex flex-wrap gap-2 md:mt-12">{actions}</div>}
        </Reveal>
      </div>
    </section>
  );
}

/** Pengganti cover bila proyek belum punya gambar: nama klien di atas latar ink (bukan teks [TBD]). */
function CoverFallback({ client }: { client: string }) {
  return (
    <div className="absolute inset-0 grid place-items-center bg-[#0A0E1A] p-6 text-center text-[#FFFFFF]">
      <div aria-hidden="true" className="absolute -bottom-16 -right-10 size-48 rounded-full glow [--glow:30%]" />
      <span className="display relative text-2xl font-bold leading-tight md:text-3xl">{client}</span>
    </div>
  );
}

/** Kartu proyek: miring 3D mengikuti kursor + kilau; `featured` = kartu besar di grid Home. */
export function ProjectCard({ study, featured = false, locale = "id" }: { study: CaseStudy; featured?: boolean; locale?: Locale }) {
  const t = ui[locale].card;
  const href = lp(locale, `/works/${study.slug}`);
  return (
    <PointerParallax className="h-full">
      <Link
        href={href}
        // Tahap 1: detail studi kasus masih Bahasa Indonesia.
        hrefLang={locale === "en" && !href.startsWith("/en") ? "id" : undefined}
        className="tilt group relative flex h-full flex-col gap-4 overflow-hidden rounded-[24px] border border-line bg-surface pb-4 hover:border-ink/30 hover:shadow-[0_24px_50px_-28px_rgb(10_14_26/0.55)]"
      >
        <div
          className={`relative grid place-items-center overflow-hidden rounded-t-[16px] bg-line text-sm text-muted ${
            featured ? "h-[260px] md:h-auto md:flex-1 md:min-h-[420px]" : "h-[260px]"
          }`}
        >
          {study.cover ? (
            <Image
              src={study.cover}
              alt={t.shot(study.title, study.client)}
              fill
              sizes={featured ? "(min-width: 768px) 820px, calc(100vw - 32px)" : "(min-width: 768px) 400px, calc(100vw - 32px)"}
              className="object-cover transition duration-700 group-hover:scale-[1.06] motion-reduce:group-hover:scale-100"
            />
          ) : (
            <CoverFallback client={study.client} />
          )}
          <span aria-hidden="true" className="tilt-glare pointer-events-none absolute inset-0" />
          <span className="absolute left-4 top-4 rounded-full bg-bg/85 px-3 py-1 text-xs font-semibold backdrop-blur">{study.year && !study.year.includes("[TBD") ? study.year : study.client}</span>
        </div>
        <div className="flex min-w-0 flex-col gap-0.5 px-4">
          <p className="text-sm text-muted">{study.categories.map((c) => categoryLabel(locale, c)).join(" & ")}</p>
          <h3 className={`flex items-start gap-2 font-bold leading-snug ${featured ? "text-xl md:text-3xl" : "text-xl"}`}>
            <span className="line-clamp-2">
              {study.title} {t.by} {study.client}
            </span>
            <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-accent text-on-accent opacity-0 transition duration-300 group-hover:opacity-100 motion-reduce:transition-none">
              <Chevron className="size-4" />
            </span>
          </h3>
        </div>
      </Link>
    </PointerParallax>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-1 text-sm font-semibold hover:underline">
      {children} <Chevron className="size-4" />
    </Link>
  );
}

export { ButtonLink };
