import type { Metadata } from "next";
import Link from "next/link";
import { getServices } from "@/lib/content";
import { CtaBanner } from "@/components/cta-banner";

export const metadata: Metadata = {
  title: "Layanan UI/UX, Website, Web App & Mobile",
  description: "Empat layanan inti dari riset UX sampai rilis aplikasi. Pilih layanan yang sesuai kebutuhan bisnis Anda.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="mx-auto max-w-[1200px] px-4 pt-12 md:px-8 md:pt-20">
        <p className="eyebrow">Layanan</p>
        <h1 className="display mt-4 text-[clamp(2rem,5.5vw,4.5rem)] font-bold">
          Layanan UI/UX, Website, Web App & Mobile Development
        </h1>
        <p className="mt-8 max-w-2xl text-lg text-muted">Empat layanan, satu tim yang sama dari awal sampai rilis.</p>
      </section>

      <div className="mx-auto mt-20 max-w-[1200px] space-y-20 px-4 md:px-8">
        {getServices().map((s, i) => (
          <section key={s.slug} aria-labelledby={s.slug} className="grid gap-8 md:grid-cols-2 md:items-center">
            <div className={`grid aspect-[4/3] place-items-center rounded-[var(--radius-card)] bg-surface text-sm text-muted ${i % 2 ? "md:order-2" : ""}`}>
              [TBD: visual {s.shortName}]
            </div>
            <div>
              <h2 id={s.slug} className="display text-3xl font-bold md:text-4xl">{s.name}</h2>
              <p className="mt-4 text-muted">{s.problem}</p>
              <h3 className="mt-6 font-semibold">Apa yang Anda dapat</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
                {s.scope.map((x) => <li key={x}>{x}</li>)}
              </ul>
              <Link href={`/services/${s.slug}`} className="mt-6 inline-block font-medium underline underline-offset-4">
                Pelajari {s.name} →
              </Link>
            </div>
          </section>
        ))}
      </div>

      <section aria-labelledby="faq" className="mx-auto mt-24 max-w-[1200px] px-4 md:px-8">
        <h2 id="faq" className="display text-3xl font-bold">FAQ</h2>
        <div className="mt-8 divide-y divide-line border-y border-line">
          {[
            ["Berapa lama satu proyek?", "[TBD: kisaran durasi per jenis proyek]"],
            ["Berapa kisaran biayanya?", "[TBD: kisaran biaya]"],
            ["Apakah ada dukungan setelah rilis?", "[TBD: paket dukungan pasca-rilis]"],
          ].map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="cursor-pointer list-none font-medium">{q}</summary>
              <p className="mt-3 text-muted">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="mt-24">
        <CtaBanner />
      </div>
    </>
  );
}
