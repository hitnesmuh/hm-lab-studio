import type { Metadata } from "next";
import { Reveal } from "@/components/ui/reveal";
import { CtaBanner } from "@/components/cta-banner";
import { Breadcrumbs, JsonLd } from "@/components/json-ld";
import { FaqList, faqSchema } from "@/components/faq/faq-list";
import { TwoTone, container } from "@/components/page-sections";
import { generalFaq, servicesFaq } from "@/content/faq";
import { pageMetadata } from "@/lib/seo";
import { generalFaqEn, servicesFaqEn } from "@/content/en/faq";
import type { Locale } from "@/i18n/config";

const copy = {
  id: {
    metaTitle: "FAQ — Biaya, Durasi & Proses Kerja",
    description:
      "Jawaban seputar biaya, durasi, proses kerja, teknologi, dan dukungan setelah rilis untuk proyek website, web app, dan aplikasi mobile di HITS Digital Studio.",
    title: "Pertanyaan yang",
    accent: "Sering Diajukan",
    body: "Hal-hal yang biasa ditanyakan sebelum memulai proyek bersama kami. Tidak menemukan jawabannya? Hubungi kami lewat form atau WhatsApp.",
    items: [...generalFaq.slice(0, 2), ...servicesFaq, ...generalFaq.slice(2)],
    cta: "Masih ada pertanyaan? Tanyakan langsung.",
    wa: "Halo HITS Digital Studio, saya punya pertanyaan sebelum memulai proyek.",
  },
  en: {
    metaTitle: "FAQ — Cost, Timeline & Process",
    description:
      "Answers about cost, timeline, process, technology, and post-launch support for website, web app, and mobile app projects at HITS Digital Studio.",
    title: "Frequently Asked",
    accent: "Questions",
    body: "What people usually ask before starting a project with us. Can't find your answer? Reach us through the form or WhatsApp.",
    items: [...generalFaqEn.slice(0, 2), ...servicesFaqEn, ...generalFaqEn.slice(2)],
    cta: "Still have questions? Ask us directly.",
    wa: "Hello HITS Digital Studio, I have a question before starting a project.",
  },
} satisfies Record<Locale, unknown>;

export const faqMetadata = (locale: Locale): Metadata =>
  pageMetadata({ title: copy[locale].metaTitle, description: copy[locale].description, path: "/faq", locale });

export function FaqView({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const items = c.items;
  return (
    <>
      <Breadcrumbs locale={locale} items={[{ name: "FAQ", path: "/faq" }]} />
      <JsonLd data={faqSchema(items)} />
      <section className={`${container} pt-12 md:pt-20`}>
        <p className="rise eyebrow">FAQ</p>
        <h1 className="rise-solid display mt-3 text-[clamp(2.25rem,4.4vw,4rem)] font-bold leading-[1.05] [--d:0.05s]">
          <TwoTone title={c.title} accent={c.accent} />
        </h1>
        <p className="rise mt-6 max-w-2xl text-muted [--d:0.15s] md:text-lg">{c.body}</p>
        <Reveal delay={0.1} className="mt-10">
          <FaqList items={items} />
        </Reveal>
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
