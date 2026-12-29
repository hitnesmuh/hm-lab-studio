import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/json-ld";
import { CtaBanner } from "@/components/cta-banner";
import { TwoTone, container } from "@/components/page-sections";
import { pageMetadata } from "@/lib/seo";
import { Estimator } from "./estimator";

export const metadata: Metadata = pageMetadata({
  title: "Estimasi Biaya Pembuatan Website, Web App & Aplikasi",
  description:
    "Hitung kisaran biaya dan durasi pembuatan website, web app, aplikasi mobile, atau UI/UX design. Pilih layanan dan skala proyek, lihat estimasinya langsung.",
  path: "/estimasi",
});

export default function EstimasiPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Estimasi Biaya", path: "/estimasi" }]} />
      <section className={`${container} pt-12 md:pt-20`}>
        <p className="rise eyebrow">Estimasi Biaya</p>
        <h1 className="rise-solid display mt-3 text-[clamp(2.25rem,4.4vw,4rem)] font-bold leading-[1.05] [--d:0.05s]">
          <TwoTone title="Berapa biaya" accent="proyek Anda?" />
        </h1>
        <p className="rise mt-6 max-w-2xl text-muted [--d:0.15s] md:text-lg">
          Pilih layanan, skala, dan kebutuhan tambahan. Kisaran biaya dan durasi langsung muncul, lalu kirim sebagai brief
          bila ingin penawaran resmi.
        </p>
        <div className="rise mt-10 [--d:0.2s]">
          <Estimator />
        </div>
      </section>
      <div className="mt-24 md:mt-[120px]">
        <CtaBanner
          title="Kebutuhan Anda tidak ada di daftar? Ceritakan langsung."
          whatsappText="Halo HITS Digital Studio, saya ingin diskusi estimasi biaya proyek."
        />
      </div>
    </>
  );
}
