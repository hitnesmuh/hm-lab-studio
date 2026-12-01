import Link from "next/link";
import { site } from "@/lib/site";
import { getServices } from "@/lib/content";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-4 py-16 md:grid-cols-4 md:px-8">
        <div>
          <p className="display text-lg font-bold">HM Lab Studio</p>
          <p className="mt-3 text-sm text-muted">{site.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <p className="eyebrow mb-4">Menu</p>
          <ul className="space-y-2 text-sm">
            {site.nav.map((i) => (
              <li key={i.href}>
                <Link href={i.href} className="hover:underline">{i.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="eyebrow mb-4">Layanan</p>
          <ul className="space-y-2 text-sm">
            {getServices().map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:underline">{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-4">Kontak</p>
          <ul className="space-y-2 text-sm text-muted">
            <li>{site.email}</li>
            <li>{site.whatsapp}</li>
            <li>{site.location}</li>
          </ul>
        </div>
      </div>
      <p className="mx-auto max-w-[1200px] px-4 pb-10 text-xs text-muted md:px-8">
        © 2026 HM Lab Studio. Dirancang dan dibangun oleh tim kami sendiri.
      </p>
    </footer>
  );
}
