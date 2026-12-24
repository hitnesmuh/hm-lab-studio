import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { CtaBanner } from "@/components/cta-banner";
import { Breadcrumbs, JsonLd } from "@/components/json-ld";
import { FaqList } from "@/components/faq/faq-list";
import { ButtonLink, HeroDark, ProjectCard, TextLink, TwoTone, container } from "@/components/page-sections";
import { generalFaq, servicesFaq } from "@/content/faq";
import { getCaseStudies, getServices } from "@/lib/content";
import { getIndustries } from "@/lib/content/industries";
import { getInsights } from "@/lib/content/insights";
import { localServiceSchema, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

/**
 * Landing lokal (HM-SEO): menargetkan "jasa pembuatan website & aplikasi Bandung" sebagai payung
 * keempat layanan. Halaman layanan Website tetap menargetkan "jasa pembuatan website Bandung".
 * Semua fakta diambil dari data situs (tahun berdiri, jumlah proyek, layanan, FAQ).
 */
const path = "/bandung";
const title = "Jasa Pembuatan Website & Aplikasi di Bandung";
const description =
  "Software house di Bandung untuk website, web app, dan aplikasi mobile. Satu tim dari riset, UI/UX, hingga rilis. Lihat studi kasus dan konsultasikan proyek.";

export const metadata: Metadata = pageMetadata({ title: { absolute: title }, description, path });

const steps = generalFaq.find((f) => f.question.startsWith("Bagaimana tahapan"))?.bullets ?? [];
const faqs = [
  {
    question: "Di mana lokasi HITS Digital Studio?",
    answer: [
      "Studio kami berbasis di Bandung, Jawa Barat, dan berdiri sejak 2020. Diskusi proyek bisa dilakukan lewat form kontak, WhatsApp, maupun pertemuan online.",
    ],
  },
  ...generalFaq.filter((f) => f.question.startsWith("Apakah melayani klien")),
  ...servicesFaq.slice(0, 2),
];

export default function BandungPage() {
  const studies = getCaseStudies();
  const featured = studies.filter((c) => c.cover).slice(0, 6);
  const facts = [
    { value: "2020", label: "Berdiri di Bandung" },
    { value: String(studies.length), label: "Proyek di portofolio" },
    { value: "4", label: "Layanan, satu tim" },
    { value: site.replyTime.replace("x", "×"), label: "Waktu balasan" },
  ];

  return (
    <>
      <Breadcrumbs items={[{ name: "Bandung", path }]} />
      <JsonLd data={localServiceSchema({ path, name: title, description })} />
      <HeroDark
        covers={featured.flatMap((c) => c.cover ?? [])}
        title="Jasa Pembuatan Website & Aplikasi di"
        highlight="Bandung"
        size="md"
        description="HITS Digital Studio adalah studio UI/UX dan software house di Bandung. Kami merancang dan membangun website, web app, dan aplikasi mobile untuk bisnis, startup, dan instansi."
        actions={
          <>
            <ButtonLink href="/contact" size="lg" variant="accent">Konsultasikan Proyek</ButtonLink>
            <ButtonLink href="#karya" size="lg" variant="ghost">Lihat Studi Kasus</ButtonLink>
          </>
        }
      />

      <section aria-labelledby="fakta" className={`${container} mt-16 md:mt-[120px]`}>
        <h2 id="fakta" className="sr-only">HITS Digital Studio dalam angka</h2>
        <dl className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {facts.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.08} className="rounded-[20px] bg-surface p-6">
              <dt className="text-sm text-muted">{f.label}</dt>
              <dd className="display mt-2 text-3xl font-bold md:text-4xl">{f.value}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <section aria-labelledby="layanan" className={`${container} mt-24 md:mt-[120px]`}>
        <Reveal>
          <h2 id="layanan" className="display text-3xl font-bold md:text-5xl md:leading-[1.5]">
            <TwoTone title="Layanan Kami di" accent="Bandung" />
          </h2>
          <p className="mt-4 max-w-2xl text-muted md:text-lg">
            Ambil satu layanan atau semuanya sekaligus. Desain dan development dikerjakan oleh tim yang sama, jadi hasil akhirnya
            sesuai dengan yang Anda setujui di desain.
          </p>
        </Reveal>
        <ul className="mt-8 grid gap-3 md:grid-cols-2">
          {getServices().map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="group flex h-full flex-col gap-1 rounded-[20px] border border-line p-6 transition-colors hover:bg-surface">
                <span className="text-lg font-semibold group-hover:underline">{s.name}</span>
                <span className="text-sm text-muted">{s.seoTitle}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="karya" aria-labelledby="karya-judul" className={`${container} mt-24 scroll-mt-28 md:mt-[120px]`}>
        <Reveal>
          <h2 id="karya-judul" className="display text-3xl font-bold md:text-5xl md:leading-[1.5]">
            <TwoTone title="Studi" accent="Kasus" />
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {featured.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 3) * 0.1}>
              <ProjectCard study={c} />
            </Reveal>
          ))}
        </div>
        <div className="mt-8">
          <TextLink href="/works">Lihat semua {studies.length} proyek</TextLink>
        </div>
      </section>

      {steps.length > 0 && (
        <section aria-labelledby="proses" className={`${container} mt-24 md:mt-[120px]`}>
          <Reveal>
            <h2 id="proses" className="display text-3xl font-bold md:text-5xl md:leading-[1.5]">
              <TwoTone title="Cara Kami" accent="Bekerja" />
            </h2>
          </Reveal>
          <ol className="mt-8 grid gap-5 md:grid-cols-4">
            {steps.map((s, i) => {
              const [name, ...rest] = s.split(": ");
              return (
                <Reveal as="li" key={name} delay={i * 0.08} className="rounded-[20px] bg-surface p-6">
                  <span className="display text-sm font-bold text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 text-lg font-semibold">{name}</h3>
                  <p className="mt-2 text-sm text-muted">{rest.join(": ")}</p>
                </Reveal>
              );
            })}
          </ol>
          <div className="mt-8">
            <TextLink href="/insights/tahapan-membuat-aplikasi">Baca: tahapan membuat aplikasi</TextLink>
          </div>
        </section>
      )}

      <nav aria-labelledby="industri" className={`${container} mt-24 md:mt-[120px]`}>
        <h2 id="industri" className="display text-2xl font-bold md:text-4xl">
          <TwoTone title="Solusi per" accent="Industri" />
        </h2>
        <ul className="mt-6 grid gap-3 md:grid-cols-4">
          {getIndustries().map((o) => (
            <li key={o.slug}>
              <Link href={`/industri/${o.slug}`} className="group flex h-full flex-col gap-1 rounded-[20px] bg-surface p-6">
                <span className="font-semibold group-hover:underline">{o.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section aria-labelledby="tanya" className={`${container} mt-24 md:mt-[120px]`}>
        <h2 id="tanya" className="display text-2xl font-bold md:text-4xl">
          <TwoTone title="Pertanyaan" accent="Umum" />
        </h2>
        <div className="mt-6">
          <FaqList items={faqs} />
        </div>
        <p className="mt-6 text-sm text-muted">
          Pertanyaan lain? Lihat <Link href="/faq" className="font-semibold text-ink hover:underline">FAQ lengkap</Link> atau{" "}
          <Link href={`/insights/${getInsights().find((a) => a.slug.startsWith("cara-menyiapkan"))?.slug ?? ""}`} className="font-semibold text-ink hover:underline">
            panduan menyiapkan brief proyek
          </Link>
          .
        </p>
      </section>

      <div className="mt-24 md:mt-[120px]">
        <CtaBanner
          title="Punya proyek di Bandung atau sekitarnya?"
          whatsappText="Halo HITS Digital Studio, saya dari Bandung dan ingin konsultasi proyek."
        />
      </div>
    </>
  );
}
