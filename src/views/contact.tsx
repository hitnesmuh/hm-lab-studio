import { Reveal } from "@/components/ui/reveal";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ContactForm } from "@/app/contact/contact-form";
import { ButtonLink, HeroSplit, TiltFrame, container } from "@/components/page-sections";
import Image from "next/image";
import { site } from "@/lib/site";
import contactBanner from "../../public/images/pages/contact-banner.jpg";
import { Breadcrumbs } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import { type Locale } from "@/i18n/config";

const copy = {
  id: {
    metaTitle: "Hubungi Kami — Diskusikan Proyek Anda",
    description: `Konsultasikan proyek website, web app, atau aplikasi mobile Anda dengan HITS Digital Studio. Isi form singkat, kami balas dalam ${site.replyTime}.`,
    crumb: "Kontak",
    heroTitle: "Mari berbincang,",
    heroHighlight: "hubungi kami.",
    heroBody: `Ceritakan ide atau kendala Anda. Kami balas dalam ${site.replyTime} dengan langkah awal yang jelas, tanpa komitmen.`,
    formBtn: "Isi Form Inquiry",
    wa: "Chat WhatsApp",
    replyLabel: "Waktu balas",
    reply: site.replyTime,
    firstLabel: "Langkah pertama",
    first: "Diskusi singkat, tanpa komitmen",
    location: "Lokasi",
    locationValue: site.location,
    after: "Setelah Anda mengirim form",
    steps: [
      `Kami membaca brief Anda dan membalas dalam ${site.replyTime}.`,
      "Sesi diskusi singkat untuk memahami tujuan, pengguna, dan batasan proyek.",
      "Anda menerima rincian scope dan penawaran biaya yang jelas sebelum pekerjaan dimulai.",
    ],
    form: "Form inquiry",
  },
  en: {
    metaTitle: "Contact Us — Discuss Your Project",
    description:
      "Talk to HITS Digital Studio about your website, web app, or mobile app project. Fill in a short form and we reply within one business day.",
    crumb: "Contact",
    heroTitle: "Let's talk,",
    heroHighlight: "get in touch.",
    heroBody: "Tell us about your idea or challenge. We reply within one business day with clear next steps, no commitment.",
    formBtn: "Fill in the Inquiry Form",
    wa: "Chat on WhatsApp",
    replyLabel: "Reply time",
    reply: "One business day",
    firstLabel: "First step",
    first: "A short call, no commitment",
    location: "Location",
    locationValue: "Bandung, Indonesia",
    after: "After you send the form",
    steps: [
      "We read your brief and reply within one business day.",
      "A short discussion to understand your goals, users, and project constraints.",
      "You receive a clear scope breakdown and quote before any work begins.",
    ],
    form: "Inquiry form",
  },
} satisfies Record<Locale, unknown>;

export const contactMetadata = (locale: Locale): Metadata =>
  pageMetadata({ title: copy[locale].metaTitle, description: copy[locale].description, path: "/contact", locale });

function InfoItem({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-2 rounded-[24px] bg-surface px-6 py-5 text-sm font-medium">
      <svg viewBox="0 0 24 24" className="size-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        {icon}
      </svg>
      <span className="sr-only">{label}: </span>
      {children}
    </div>
  );
}


export function ContactView({ locale }: { locale: Locale }) {
  const c = copy[locale];
  return (
    <>
      <Breadcrumbs locale={locale} items={[{ name: c.crumb, path: "/contact" }]} />
      <HeroSplit
        title={c.heroTitle}
        highlight={c.heroHighlight}
        description={c.heroBody}
        actions={
          <>
            <ButtonLink href="#form-inquiry" size="lg" variant="accent">{c.formBtn}</ButtonLink>
            <ButtonLink href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" size="lg" variant="ghost">{c.wa}</ButtonLink>
          </>
        }
        visual={
          <div className="relative mx-auto max-w-[520px] pb-10 md:pb-0">
            <TiltFrame>
              <div className="relative aspect-[5/4]">
                <Image src={contactBanner} alt="" fill priority sizes="(min-width: 768px) 520px, 110vw" className="object-cover" />
              </div>
            </TiltFrame>
            <div className="layer absolute left-0 top-8 [--depth:-26px] md:-left-12">
              <div className="float rounded-2xl border border-line bg-bg/90 px-4 py-3 shadow-xl backdrop-blur flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-full bg-accent text-on-accent" aria-hidden="true">
                  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" strokeLinecap="round" /></svg>
                </span>
                <span className="text-sm"><span className="block text-xs text-muted">{c.replyLabel}</span><span className="font-semibold">{c.reply}</span></span>
              </div>
            </div>
            <div className="layer absolute -bottom-2 right-0 [--depth:-34px] md:-right-10">
              <div className="float rounded-2xl border border-line bg-bg/90 px-4 py-3 shadow-xl backdrop-blur [animation-delay:-2s]">
                <span className="block text-xs text-muted">{c.firstLabel}</span>
                <span className="text-sm font-semibold">{c.first}</span>
              </div>
            </div>
          </div>
        }
      />

      <div className={`${container} mt-10`}>
        <hr className="border-line" />
      </div>

      <div className={`${container} mt-10 flex flex-col gap-10 lg:flex-row lg:items-stretch`}>
        <Reveal as="aside" variant="left" className="flex w-full flex-col gap-5 lg:w-[400px] lg:shrink-0">
          <InfoItem label="Email" icon={<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" strokeLinejoin="round" /></>}>
            <a href={`mailto:${site.email}`} className="hover:underline">{site.email}</a>
          </InfoItem>
          <InfoItem label="WhatsApp" icon={<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" strokeLinejoin="round" />}>
            <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">{site.whatsapp}</a>
          </InfoItem>
          <InfoItem label={c.location} icon={<><path d="M12 21s-7-6.5-7-12a7 7 0 1 1 14 0c0 5.5-7 12-7 12Z" strokeLinejoin="round" /><circle cx="12" cy="9" r="2.5" /></>}>
            {c.locationValue}
          </InfoItem>

          <div className="relative min-h-[320px] flex-1 overflow-hidden rounded-[20px] bg-surface">
            <div aria-hidden="true" className="drift absolute left-[-160px] top-1/2 -translate-y-1/2">
              {[400, 560, 720, 880, 1040].map((d) => (
                <span
                  key={d}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-[24px] border-line"
                  style={{ width: d, height: d }}
                />
              ))}
            </div>
            <div className="relative p-5">
              <h2 className="display text-2xl font-bold leading-[1.3] md:text-3xl">{c.after}</h2>
              <ol className="mt-5 space-y-4">
                {c.steps.map((t, i) => (
                  <li key={t} className="flex gap-3">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-ink text-xs font-bold text-on-ink">
                      {i + 1}
                    </span>
                    <span className="pt-0.5">{t}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>

        <Reveal id="form-inquiry" variant="right" delay={0.1} className="flex-1 scroll-mt-28 rounded-[20px] bg-surface p-4 md:p-10">
          <h2 className="sr-only">{c.form}</h2>
          <ContactForm locale={locale} />
        </Reveal>
      </div>
    </>
  );
}
