import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ButtonLink, Chevron } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { PointerParallax } from "@/components/ui/pointer-parallax";
import type { CaseStudy } from "@/lib/content";
import heroWaves from "../../public/images/home/hero-waves.webp";
import worksBanner from "../../public/images/pages/works-banner.webp";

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

/** Hero kartu kaca (Figma: Hero Banner di Home, About, Service). */
export function PageHero({
  title,
  accent,
  description,
  actions,
  children,
}: {
  title: string;
  accent?: string;
  description: string;
  actions?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className={`relative overflow-x-clip pt-4 ${children ? "pb-[110px] md:pb-[134px]" : "pb-4"}`}>
      {/* Cahaya aksen + gelombang dekoratif (bukan konten). */}
      <div aria-hidden="true" className="parallax pointer-events-none absolute left-1/2 top-1/3 size-[560px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px] [--p:60px]" />
      <div
        aria-hidden="true"
        style={{ backgroundImage: `url(${heroWaves.src})` }}
        className="drift pointer-events-none absolute left-1/2 top-1/2 aspect-[522/370] w-[1495px] max-w-none -translate-x-1/2 -translate-y-1/2 bg-contain bg-center bg-no-repeat opacity-60 mix-blend-difference dark:mix-blend-screen"
      />
      <div className={container}>
        <div
          className={`relative rounded-[24px] border border-line bg-surface/60 px-4 pt-14 backdrop-blur-[10px] md:rounded-[40px] md:px-16 md:pt-24 ${
            children ? "" : "pb-14 md:min-h-[600px] md:pb-24 md:pt-[180px]"
          }`}
        >
          <div className="text-center">
            <h1 className="rise-solid display text-[clamp(2.25rem,5.5vw,4.5rem)] font-bold leading-[1.15] md:leading-[1.3]">
              <TwoTone title={title} accent={accent} />
            </h1>
            <p className="rise mx-auto mt-4 max-w-3xl text-muted [--d:0.12s] md:text-lg">{description}</p>
          </div>
          {actions && (
            <div className="rise mt-10 flex flex-wrap items-center justify-center gap-2 [--d:0.22s] md:mt-12">{actions}</div>
          )}
          {children && <div className="rise-solid [--d:0.2s]">{children}</div>}
        </div>
      </div>
    </section>
  );
}

/** Bingkai perangkat yang menjorok keluar dari kartu hero.
 *  Isi layar: gambar (opsional varian gelap yang ditukar sesuai tema), children, atau label placeholder. */
export function DeviceMockup({
  label,
  image,
  imageDark,
  alt = "",
  priority = false,
  children,
}: {
  label?: string;
  image?: StaticImageData;
  imageDark?: StaticImageData;
  alt?: string;
  priority?: boolean;
  children?: ReactNode;
}) {
  // >100vw di mobile: Lighthouse menilai gambar srcset dari nilai sizes; tampilan ~80vw x DPR
  // butuh sizes minimal ~1,3x lebar tampil agar tidak dianggap resolusi rendah.
  const sizes = "(min-width: 901px) 877px, 110vw";
  return (
    <div className="relative mx-auto -mb-[110px] mt-12 aspect-[901/504] w-full max-w-[901px] md:-mb-[134px] md:mt-14">
      {/* Bezel selalu gelap (ink #0A0E1A dari palet) di kedua tema. */}
      <div className="relative grid size-full place-items-center overflow-hidden rounded-t-[20px] border-[8px] border-b-0 border-[#0A0E1A] bg-bg text-center text-sm text-muted ring-1 ring-line md:rounded-t-[28px] md:border-[12px]">
        {image && (
          <Image
            src={image}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className={`object-cover object-top ${imageDark ? "dark:hidden" : ""}`}
          />
        )}
        {imageDark && (
          <Image
            src={imageDark}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className="hidden object-cover object-top dark:block"
          />
        )}
        {children}
        {!image && !children && label}
      </div>
    </div>
  );
}

/** Banner judul halaman 400px (Figma: CTA Section di Projects & Contact). */
export function PageBanner({
  title,
  accent,
  description,
  image,
}: {
  title: string;
  accent?: string;
  description: string;
  image?: StaticImageData;
}) {
  return (
    <section className={`${container} pt-4`}>
      <div className="relative grid min-h-[280px] place-items-center overflow-hidden rounded-[20px] bg-surface px-4 py-16 md:min-h-[400px] md:px-[100px]">
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 left-1/2 size-[480px] -translate-x-1/2 rounded-full bg-accent/25 blur-[110px]" />
        {image ? (
          <>
            <Image src={image} alt="" priority fill sizes="1240px" className="object-cover" />
            <div aria-hidden="true" className="absolute inset-0 bg-[#0A0E1A]/40" />
          </>
        ) : (
          <div
            aria-hidden="true"
            style={{ backgroundImage: `url(${worksBanner.src})` }}
            className="drift pointer-events-none absolute left-1/2 top-[-130px] aspect-[800/567] w-[1240px] max-w-none -translate-x-1/2 bg-contain bg-no-repeat mix-blend-difference dark:mix-blend-screen"
          />
        )}
        <div className={`relative text-center ${image ? "text-[#FFFFFF]" : ""}`}>
          <h1 className="rise-solid display text-[clamp(2rem,4.5vw,3rem)] font-bold leading-[1.5]">
            {title}
            {accent && <span className={image ? "text-[#FFFFFF]/70" : "text-muted"}> {accent}</span>}
          </h1>
          <p className={`rise mx-auto mt-2 max-w-3xl [--d:0.12s] md:text-lg ${image ? "text-[#FFFFFF]/80" : "text-muted"}`}>{description}</p>
        </div>
      </div>
    </section>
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
