import type { Metadata } from "next";
import { ContactForm } from "./contact-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hubungi Kami — Diskusikan Proyek Anda",
  description: `Ceritakan kebutuhan proyek Anda. Tim kami membalas dalam ${site.replyTime}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-[1200px] px-4 pt-12 md:px-8 md:pt-20">
      <p className="eyebrow">Kontak</p>
      <h1 className="display mt-4 text-[clamp(2.25rem,6vw,4.5rem)] font-bold">Diskusikan proyek Anda</h1>
      <p className="mt-6 max-w-xl text-lg text-muted">Ceritakan proyek Anda. Kami membalas dalam {site.replyTime}.</p>

      <div className="mt-16 grid gap-16 md:grid-cols-12">
        <div className="md:col-span-7">
          <h2 className="sr-only">Form inquiry</h2>
          <ContactForm />
        </div>
        <aside className="md:col-span-5">
          <h2 className="display text-xl font-bold">Kontak langsung</h2>
          <dl className="mt-6 space-y-4 text-sm">
            <div><dt className="eyebrow">Email</dt><dd className="mt-1">{site.email}</dd></div>
            <div><dt className="eyebrow">WhatsApp</dt><dd className="mt-1">{site.whatsapp}</dd></div>
            <div><dt className="eyebrow">Lokasi</dt><dd className="mt-1">{site.location}</dd></div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
