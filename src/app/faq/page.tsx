import type { Metadata } from "next";
import { Reveal } from "@/components/ui/reveal";
import { CtaBanner } from "@/components/cta-banner";
import { Breadcrumbs, JsonLd } from "@/components/json-ld";
import { FaqList, faqSchema } from "@/components/faq/faq-list";
import { TwoTone, container } from "@/components/page-sections";
import { generalFaq, servicesFaq } from "@/content/faq";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "FAQ — Biaya, Durasi & Proses Kerja",
  description:
    "Jawaban seputar biaya, durasi, proses kerja, teknologi, dan dukungan setelah rilis untuk proyek website, web app, dan aplikasi mobile di HITS Digital Studio.",
  path: "/faq",
});

const items = [...generalFaq.slice(0, 2), ...servicesFaq, ...generalFaq.slice(2)];

export default function FaqPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "FAQ", path: "/faq" }]} />
      <JsonLd data={faqSchema(items)} />
      <section className={`${container} pt-12 md:pt-20`}>
        <p className="rise eyebrow">FAQ</p>
        <h1 className="rise-solid display mt-3 text-[clamp(2.25rem,4.4vw,4rem)] font-bold leading-[1.05] [--d:0.05s]">
          <TwoTone title="Pertanyaan yang" accent="Sering Diajukan" />
        </h1>
        <p className="rise mt-6 max-w-2xl text-muted [--d:0.15s] md:text-lg">
          Hal-hal yang biasa ditanyakan sebelum memulai proyek bersama kami. Tidak menemukan jawabannya? Hubungi kami lewat form
          atau WhatsApp.
        </p>
        <Reveal delay={0.1} className="mt-10">
          <FaqList items={items} />
        </Reveal>
      </section>
      <div className="mt-24 md:mt-[120px]">
        <CtaBanner
          title="Masih ada pertanyaan? Tanyakan langsung."
          whatsappText="Halo HITS Digital Studio, saya punya pertanyaan sebelum memulai proyek."
        />
      </div>
    </>
  );
}
