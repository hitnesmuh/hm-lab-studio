import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/section-heading";
import { CtaBanner } from "@/components/cta-banner";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description: "Kenali tim, nilai, dan cara kerja HM Lab Studio dalam merancang dan membangun produk digital.",
  alternates: { canonical: "/about" },
};

const values = [
  { name: "Craft", text: "Detail kecil menentukan kualitas. Kami merawat setiap piksel dan setiap baris kode." },
  { name: "Clarity", text: "Komunikasi jelas, progres terlihat setiap minggu, tanpa jargon." },
  { name: "Ownership", text: "Kami memperlakukan produk klien seperti produk kami sendiri." },
];

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-[1200px] px-4 pt-12 md:px-8 md:pt-20">
        <p className="eyebrow">Tentang</p>
        <h1 className="display mt-4 text-[clamp(2.25rem,6vw,4.5rem)] font-bold">Tentang HM Lab Studio</h1>
        <p className="mt-8 max-w-2xl text-lg text-muted">
          Kami adalah tim desainer dan engineer yang percaya produk bagus lahir dari kolaborasi.
        </p>
      </section>

      <section aria-labelledby="cerita" className="mx-auto mt-24 max-w-[1200px] px-4 md:px-8">
        <SectionHeading id="cerita" eyebrow="Cerita" title="Cerita kami" />
        <p className="max-w-2xl text-muted">[TBD: tahun berdiri, latar belakang pendiri, dan misi studio]</p>
      </section>

      <section aria-labelledby="nilai" className="mx-auto mt-24 max-w-[1200px] px-4 md:px-8">
        <SectionHeading id="nilai" eyebrow="Nilai" title="Nilai kami" />
        <div className="grid gap-8 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.name} className="border-t border-ink pt-6">
              <h3 className="text-xl font-semibold">{v.name}</h3>
              <p className="mt-2 text-muted">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="tim" className="mx-auto mt-24 max-w-[1200px] px-4 md:px-8">
        <SectionHeading id="tim" eyebrow="Tim" title="Tim" />
        <p className="text-muted">[TBD: foto 1:1, nama, dan peran anggota tim]</p>
      </section>

      <section aria-labelledby="stack" className="mx-auto mt-24 max-w-[1200px] px-4 md:px-8">
        <SectionHeading id="stack" eyebrow="Teknologi" title="Teknologi yang kami pakai" />
        <ul className="flex flex-wrap gap-3">
          {["Figma", "Next.js", "React", "TypeScript", "Tailwind CSS", "React Native", "Node.js"].map((t) => (
            <li key={t} className="rounded-full border border-line px-4 py-2 text-sm">{t}</li>
          ))}
        </ul>
      </section>

      <div className="mt-24">
        <CtaBanner title="Ingin bekerja sama atau bergabung?" />
      </div>
    </>
  );
}
