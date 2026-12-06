import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ButtonLink, Chevron } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { PointerParallax } from "@/components/ui/pointer-parallax";
import type { CaseStudy } from "@/lib/content";
import heroWaves from "../../public/images/home/hero-waves.webp";

export const container = "mx-auto max-w-[1240px] px-4 md:px-0";

/** Judul dua nada: kata aksen memakai warna muted dari palet (pengganti hijau Figma). */
export function TwoTone({ title, accent }: { title: string; accent?: string }) {
  return (
    <>
      {title}
      {accent && <span className="text-muted"> {accent}</span>}
    </>
  );
}

/** Hero 3D bersama (gaya Home): pill label, headline besar dengan highlight lime,
 *  glow + gelombang, lalu panggung 3D parallax (opsional). Satu-satunya <h1> halaman. */
export function Hero3D({
  eyebrow,
  title,
  highlight,
  description,
  actions,
  note,
  size = "lg",
  stage,
}: {
  eyebrow: string;
  title: string;
  /** Kata/frasa terakhir judul yang diberi highlight lime. */
  highlight?: string;
  description: string;
  actions?: ReactNode;
  note?: ReactNode;
  /** "md" untuk judul panjang (mis. kata kunci SEO). */
  size?: "lg" | "md";
  stage?: ReactNode;
}) {
  return (
    <PointerParallax as="section" className="relative overflow-x-clip pb-12 pt-8 md:pb-20 md:pt-10">
      <div aria-hidden="true" className="layer pointer-events-none absolute left-1/2 top-[38%] size-[560px] -translate-x-1/2 rounded-full bg-accent/25 blur-[120px] [--depth:-30px] md:size-[760px]" />
      <div
        aria-hidden="true"
        style={{ backgroundImage: `url(${heroWaves.src})` }}
        className="drift pointer-events-none absolute left-1/2 top-1/2 aspect-[522/370] w-[1495px] max-w-none -translate-x-1/2 -translate-y-1/2 bg-contain bg-center bg-no-repeat opacity-50 mix-blend-difference dark:mix-blend-screen"
      />
      <div className={`${container} relative`}>
        <div className="text-center">
          <h1>
            <span className="rise mx-auto inline-flex items-center gap-2 rounded-full border border-line bg-bg/70 px-4 py-1.5 text-xs font-medium backdrop-blur md:text-sm">
              <span className="pulse-dot size-2 rounded-full bg-accent text-accent" aria-hidden="true" />
              {eyebrow}
            </span>
            <span
              className={`rise-solid display mx-auto mt-6 block max-w-5xl font-bold [--d:0.05s] ${
                size === "lg" ? "text-[clamp(2.25rem,6vw,5rem)] leading-[1.05]" : "text-[clamp(2rem,4.6vw,3.75rem)] leading-[1.1]"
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
          <p className="rise mx-auto mt-6 max-w-2xl text-muted [--d:0.15s] md:text-lg">{description}</p>
          {actions && (
            <div className="rise mt-10 flex flex-wrap items-center justify-center gap-2 [--d:0.25s]">{actions}</div>
          )}
          {note && <p className="rise mt-4 text-xs text-muted [--d:0.3s] md:text-sm">{note}</p>}
        </div>
        {stage}
      </div>
    </PointerParallax>
  );
}

/** Kartu samping melayang (dekoratif) untuk panggung 3D. */
type HeroImage = StaticImageData | string;

function SideCard({ image, side }: { image: HeroImage; side: "left" | "right" }) {
  const left = side === "left";
  return (
    <div
      aria-hidden="true"
      className={`layer absolute hidden w-[34%] md:block ${
        left ? "-left-6 top-10 [--depth:-26px] lg:-left-24" : "-right-6 top-24 [--depth:-34px] lg:-right-24"
      }`}
    >
      <div className={`parallax ${left ? "[--p:50px]" : "[--p:70px]"}`}>
        <div
          className={`float overflow-hidden rounded-[18px] border border-line bg-surface shadow-2xl ${
            left
              ? "[transform:perspective(1200px)_rotateY(18deg)_rotateZ(-4deg)] [animation-delay:-2s]"
              : "[transform:perspective(1200px)_rotateY(-18deg)_rotateZ(4deg)] [animation-delay:-4s]"
          }`}
        >
          <Image
            src={image}
            alt=""
            sizes="340px"
            // Cover studi kasus berupa path string (1200×780); ilustrasi berupa import statis.
            {...(typeof image === "string" ? { width: 1200, height: 780 } : {})}
            className="block h-auto w-full"
          />
        </div>
      </div>
    </div>
  );
}

/** Panggung 3D: layar utama dalam bezel laptop + dua kartu melayang (desktop).
 *  `screen` = isi layar (gambar/elemen); `href` membuat layar jadi tautan; `caption` di bawahnya. */
export function HeroStage({
  screen,
  left,
  right,
  href,
  caption,
  compact = false,
}: {
  screen: ReactNode;
  left?: HeroImage;
  right?: HeroImage;
  href?: string;
  caption?: ReactNode;
  compact?: boolean;
}) {
  const device = (
    <>
      <div className="relative aspect-[1200/780] overflow-hidden rounded-t-[20px] border-[8px] border-b-[14px] border-[#0A0E1A] bg-[#0A0E1A] shadow-[0_40px_80px_-30px_rgb(10_14_26/0.6)] md:rounded-t-[28px] md:border-[12px] md:border-b-[20px]">
        <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none">{screen}</div>
      </div>
      <div className="mx-auto h-3 w-[112%] -translate-x-[5.4%] rounded-b-[14px] bg-gradient-to-b from-[#2a2f3d] to-[#0A0E1A]" aria-hidden="true" />
      {caption && <p className="mt-4 text-center text-sm text-muted">{caption}</p>}
    </>
  );
  return (
    <div className={`rise-solid relative mx-auto mt-12 [--d:0.2s] md:mt-16 ${compact ? "max-w-[820px]" : "max-w-[1000px]"}`}>
      {left && <SideCard image={left} side="left" />}
      {right && <SideCard image={right} side="right" />}
      <div className={`layer relative z-10 mx-auto w-full [--depth:14px] ${compact ? "md:w-[64%]" : "md:w-[70%]"}`}>
        {href ? (
          <Link href={href} className="group block">
            {device}
          </Link>
        ) : (
          <div className="group">{device}</div>
        )}
      </div>
    </div>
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

/** Kartu proyek: miring 3D mengikuti kursor + kilau; `featured` = kartu besar di grid Home. */
export function ProjectCard({ study, featured = false }: { study: CaseStudy; featured?: boolean }) {
  return (
    <PointerParallax className="h-full">
      <Link
        href={`/works/${study.slug}`}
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
              alt={`Tampilan ${study.title} oleh ${study.client}`}
              fill
              sizes={featured ? "(min-width: 768px) 820px, 110vw" : "(min-width: 768px) 400px, 110vw"}
              className="object-cover transition duration-700 group-hover:scale-[1.06] motion-reduce:group-hover:scale-100"
            />
          ) : (
            <span>[TBD: cover {study.slug}]</span>
          )}
          <span aria-hidden="true" className="tilt-glare pointer-events-none absolute inset-0" />
          <span className="absolute left-4 top-4 rounded-full bg-bg/85 px-3 py-1 text-xs font-semibold backdrop-blur">{study.year && !study.year.includes("[TBD") ? study.year : study.client}</span>
        </div>
        <div className="flex min-w-0 flex-col gap-0.5 px-4">
          <p className="text-sm text-muted">{study.categories.join(" & ")}</p>
          <h3 className={`flex items-start gap-2 font-bold leading-snug ${featured ? "text-xl md:text-3xl" : "text-xl"}`}>
            <span className="line-clamp-2">
              {study.title} oleh {study.client}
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
