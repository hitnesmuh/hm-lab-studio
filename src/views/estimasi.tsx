import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/json-ld";
import { CtaBanner } from "@/components/cta-banner";
import { TwoTone, container } from "@/components/page-sections";
import { pageMetadata } from "@/lib/seo";
import { Estimator } from "@/app/estimasi/estimator";
import type { Locale } from "@/i18n/config";

const copy = {
  id: {
    metaTitle: "Estimasi Biaya Pembuatan Website, Web App & Aplikasi",
    description:
      "Hitung kisaran biaya dan durasi pembuatan website, web app, aplikasi mobile, atau UI/UX design. Pilih layanan dan skala proyek, lihat estimasinya langsung.",
    crumb: "Estimasi Biaya",
    title: "Berapa biaya",
    accent: "proyek Anda?",
    body: "Pilih layanan, skala, dan kebutuhan tambahan. Kisaran biaya dan durasi langsung muncul, lalu kirim sebagai brief bila ingin penawaran resmi.",
    cta: "Kebutuhan Anda tidak ada di daftar? Ceritakan langsung.",
    wa: "Halo HITS Digital Studio, saya ingin diskusi estimasi biaya proyek.",
  },
  en: {
    metaTitle: "Website & App Cost Estimate",
    description:
      "Estimate the cost and timeline of a website, web app, mobile app, or UI/UX design project. Choose services and scope and see the range instantly, in IDR.",
    crumb: "Cost Estimate",
    title: "How much will",
    accent: "your project cost?",
    body: "Choose services, scope, and add-ons. The cost and timeline range appears instantly; send it as a brief if you would like a formal quote. Prices are in Indonesian rupiah (IDR).",
    cta: "Don't see what you need? Tell us directly.",
    wa: "Hello HITS Digital Studio, I would like to discuss a project cost estimate.",
  },
} satisfies Record<Locale, unknown>;

export const estimasiMetadata = (locale: Locale): Metadata =>
  pageMetadata({ title: copy[locale].metaTitle, description: copy[locale].description, path: "/estimasi", locale });

export function EstimasiView({ locale }: { locale: Locale }) {
  const c = copy[locale];
  return (
    <>
      <Breadcrumbs locale={locale} items={[{ name: c.crumb, path: "/estimasi" }]} />
      <section className={`${container} pt-12 md:pt-20`}>
        <p className="rise eyebrow">{c.crumb}</p>
        <h1 className="rise-solid display mt-3 text-[clamp(2.25rem,4.4vw,4rem)] font-bold leading-[1.05] [--d:0.05s]">
          <TwoTone title={c.title} accent={c.accent} />
        </h1>
        <p className="rise mt-6 max-w-2xl text-muted [--d:0.15s] md:text-lg">{c.body}</p>
        <div className="rise mt-10 [--d:0.2s]">
          <Estimator locale={locale} />
        </div>
      </section>
      <div className="mt-24 md:mt-[120px]">
        <CtaBanner
          locale={locale}
          title={c.cta}
          whatsappText={c.wa}
        />
      </div>
    </>
  );
}
