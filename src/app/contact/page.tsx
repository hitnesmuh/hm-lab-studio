import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ContactForm } from "./contact-form";
import { PageBanner, container } from "@/components/page-sections";
import { site } from "@/lib/site";
import contactBanner from "../../../public/images/pages/contact-banner.jpg";

export const metadata: Metadata = {
  title: "Hubungi Kami — Diskusikan Proyek Anda",
  description: `Ceritakan kebutuhan proyek Anda. Tim kami membalas dalam ${site.replyTime}.`,
  alternates: { canonical: "/contact" },
};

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

export default function ContactPage() {
  return (
    <>
      <PageBanner
        title="Mari Berbincang,"
        accent="Hubungi Kami"
        description={`Ceritakan proyek Anda. Kami membalas dalam ${site.replyTime}.`}
        image={contactBanner}
      />

      <div className={`${container} mt-10`}>
        <hr className="border-line" />
      </div>

      <div className={`${container} mt-10 flex flex-col gap-10 lg:flex-row lg:items-stretch`}>
        <aside className="flex w-full flex-col gap-5 lg:w-[400px] lg:shrink-0">
          <InfoItem label="Email" icon={<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" strokeLinejoin="round" /></>}>
            <a href={`mailto:${site.email}`} className="hover:underline">{site.email}</a>
          </InfoItem>
          <InfoItem label="WhatsApp" icon={<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" strokeLinejoin="round" />}>
            <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">{site.whatsapp}</a>
          </InfoItem>
          <InfoItem label="Lokasi" icon={<><path d="M12 21s-7-6.5-7-12a7 7 0 1 1 14 0c0 5.5-7 12-7 12Z" strokeLinejoin="round" /><circle cx="12" cy="9" r="2.5" /></>}>
            {site.location}
          </InfoItem>

          <div className="relative min-h-[320px] flex-1 overflow-hidden rounded-[20px] bg-surface">
            <div aria-hidden="true" className="absolute left-[-160px] top-1/2 -translate-y-1/2">
              {[400, 560, 720, 880, 1040].map((d) => (
                <span
                  key={d}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-[24px] border-line"
                  style={{ width: d, height: d }}
                />
              ))}
            </div>
            <div className="relative p-5">
              <h2 className="display text-2xl font-bold leading-[1.5] md:text-3xl">Mari kita bangun sesuatu yang hebat bersama-sama.</h2>
              <p className="mt-2">Bagikan ide atau tujuan proyek Anda. Kami akan membantu mengubahnya menjadi produk digital yang intuitif dan berdampak.</p>
            </div>
          </div>
        </aside>

        <div className="flex-1 rounded-[20px] bg-surface p-4 md:p-10">
          <h2 className="sr-only">Form inquiry</h2>
          <ContactForm />
        </div>
      </div>
    </>
  );
}
