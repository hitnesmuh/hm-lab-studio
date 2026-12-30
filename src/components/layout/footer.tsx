import Link from "next/link";
import { site } from "@/lib/site";
import { getServices } from "@/lib/content";
import { getIndustries } from "@/lib/content/industries";
import { Logo } from "@/components/logo";

export function Footer() {
  return (
    <footer className="mt-24 md:mt-32">
      <div aria-hidden="true" className="h-24 overflow-hidden bg-surface md:h-[240px]">
        {/* Wordmark dekoratif lewat CSS `content`: bukan teks, jadi tidak dinilai audit kontras. */}
        <div aria-hidden="true" className="display select-none whitespace-nowrap text-center text-[clamp(4rem,21vw,18.75rem)] font-bold leading-none text-line before:content-['HITS']" />
      </div>

      <div className="bg-bg py-10">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-4 md:grid-cols-[480px_1fr_1fr] md:gap-5 md:px-6 xl:px-0">
          <div className="space-y-2">
            <Logo />
            <p className="font-bold">HITS Digital Studio</p>
            <ul className="space-y-1 text-sm">
              <li>{site.location}</li>
              <li className="flex items-center gap-2">
                <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" strokeLinejoin="round" />
                </svg>
                <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">{site.whatsapp}</a>
              </li>
              <li className="flex items-center gap-2">
                <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" strokeLinejoin="round" />
                </svg>
                <a href={`mailto:${site.email}`} className="hover:underline">{site.email}</a>
              </li>
            </ul>
          </div>
          <nav aria-label="Footer">
            <p className="mb-2 font-bold">Perusahaan</p>
            <ul className="space-y-1 text-sm">
              {site.nav.map((i) => (
                <li key={i.href}>
                  <Link href={i.href} className="hover:underline">{i.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/faq" className="hover:underline">FAQ</Link>
              </li>
              <li>
                <Link href="/estimasi" className="hover:underline">Estimasi Biaya</Link>
              </li>
              <li>
                <Link href="/bandung" className="hover:underline">Software House Bandung</Link>
              </li>
            </ul>
            <p className="mb-2 mt-6 font-bold">Industri</p>
            <ul className="space-y-1 text-sm">
              {getIndustries().map((i) => (
                <li key={i.slug}>
                  <Link href={`/industri/${i.slug}`} className="hover:underline">{i.name}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="mb-2 font-bold">Layanan</p>
            <ul className="space-y-1 text-sm">
              {getServices().map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="hover:underline">{s.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <hr className="mx-auto mt-5 max-w-[1240px] border-line" />
        <p className="mx-auto mt-5 max-w-[1240px] px-4 pb-16 text-center text-sm font-medium lg:pb-0">
          Hak Cipta © 2026 HITS Digital Studio. Semua hak cipta dilindungi undang-undang.
        </p>
      </div>
    </footer>
  );
}
