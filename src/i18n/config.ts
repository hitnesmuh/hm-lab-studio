/**
 * Multi-bahasa: Bahasa Indonesia = bahasa utama di URL tanpa awalan (/about),
 * English di bawah /en (/en/about). Slug halaman sama di kedua bahasa.
 *
 * Tahap 1 (2027-01): halaman di `englishRoutes` punya versi Inggris. Tahap 2: detail studi kasus
 * dan Insight; tahap 3: Industri. Bandung sengaja Bahasa Indonesia saja (SEO lokal).
 */
export const locales = ["id", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "id";

/** Kode bahasa untuk hreflang, og:locale, dan JSON-LD inLanguage. */
export const localeMeta = {
  id: { hreflang: "id", og: "id_ID", bcp47: "id-ID", label: "Bahasa Indonesia", short: "ID" },
  en: { hreflang: "en", og: "en_US", bcp47: "en", label: "English", short: "EN" },
} as const satisfies Record<Locale, unknown>;

/** Path (tanpa awalan bahasa) yang sudah punya versi Inggris. */
export const englishRoutes = ["/", "/about", "/services", "/works", "/contact", "/estimasi", "/faq", "/insights"] as const;
const englishPrefixes = ["/services/", "/works/", "/insights/", "/industri/"];

export const hasEnglish = (path: string) =>
  (englishRoutes as readonly string[]).includes(path) || englishPrefixes.some((p) => path.startsWith(p));

export const localeFromPath = (pathname: string): Locale =>
  pathname === "/en" || pathname.startsWith("/en/") ? "en" : "id";

/** Path tanpa awalan bahasa: "/en/about" → "/about", "/en" → "/". */
export const stripLocale = (pathname: string) =>
  localeFromPath(pathname) === "en" ? pathname.slice(3) || "/" : pathname;

/**
 * Path untuk bahasa tertentu. Untuk English, path yang belum diterjemahkan tetap ke versi Indonesia
 * (misalnya detail studi kasus), agar tidak pernah menautkan ke 404. Hash & query dipertahankan.
 */
export function lp(locale: Locale, href: string) {
  if (locale === "id" || !href.startsWith("/")) return href;
  const [path, rest = ""] = splitHref(href);
  if (!hasEnglish(path)) return href;
  return `${path === "/" ? "/en" : `/en${path}`}${rest}`;
}

function splitHref(href: string): [string, string] {
  const i = href.search(/[?#]/);
  return i === -1 ? [href, ""] : [href.slice(0, i), href.slice(i)];
}

/** Tujuan tombol ganti bahasa: halaman yang sama bila ada, selain itu beranda bahasa tujuan. */
export function switchPath(pathname: string, target: Locale) {
  const base = stripLocale(pathname);
  if (target === "id") return base;
  return hasEnglish(base) ? lp("en", base) : "/en";
}
