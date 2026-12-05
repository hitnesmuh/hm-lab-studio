import { site } from "@/lib/site";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** BreadcrumbList untuk halaman dalam; Beranda otomatis jadi item pertama. */
export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  const base = site.url.replace(/\/$/, "");
  const all = [{ name: "Beranda", path: "/" }, ...items];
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
