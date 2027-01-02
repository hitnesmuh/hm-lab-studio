import { site } from "@/lib/site";
import { lp, type Locale } from "@/i18n/config";
import { ui } from "@/i18n/ui";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** BreadcrumbList untuk halaman dalam; Beranda otomatis jadi item pertama. Path ditulis tanpa awalan bahasa. */
export function Breadcrumbs({ items, locale = "id" }: { items: { name: string; path: string }[]; locale?: Locale }) {
  const base = site.url.replace(/\/$/, "");
  const all = [{ name: ui[locale].breadcrumbHome, path: "/" }, ...items].map((it) => ({ ...it, path: lp(locale, it.path) }));
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: all.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${base}${it.path}` })),
      }}
    />
  );
}
