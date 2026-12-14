import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="mx-auto max-w-[1200px] px-4 py-24 md:px-8">
      <p className="eyebrow">404</p>
      <h1 className="display mt-4 text-5xl font-bold">Halaman tidak ditemukan</h1>
      <p className="mt-6 text-muted">Kembali ke beranda, lihat layanan, atau jelajahi karya kami.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/">Beranda</ButtonLink>
        <ButtonLink href="/services" variant="secondary" arrow={false}>Lihat Layanan</ButtonLink>
        <ButtonLink href="/works" variant="secondary" arrow={false}>Lihat Karya</ButtonLink>
      </div>
    </section>
  );
}
