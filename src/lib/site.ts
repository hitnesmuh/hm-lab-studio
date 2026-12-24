export const site = {
  name: "HITS Digital Studio",
  tagline: "Dirancang rapi, dibangun andal.",
  description:
    "Studio UI/UX & software house di Bandung. Jasa pembuatan website, web app, dan aplikasi mobile untuk bisnis dan instansi, dari riset sampai rilis.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  // Situs tidak diindeks sampai konten final siap. Set ALLOW_INDEXING=true di Vercel saat go-live.
  allowIndexing: process.env.ALLOW_INDEXING === "true",
  email: "business.hitnes@gmail.com",
  whatsapp: "+62 851-1158-7733",
  whatsappUrl: "https://wa.me/6285111587733",
  location: "Bandung, Indonesia",
  replyTime: "1x24 jam kerja",
  nav: [
    { href: "/about", label: "Tentang" },
    { href: "/services", label: "Layanan" },
    { href: "/works", label: "Karya" },
    { href: "/insights", label: "Insight" },
    { href: "/contact", label: "Kontak" },
  ],
} as const;

/** Link WhatsApp dengan pesan pembuka yang sudah terisi. */
export function whatsappLink(text: string) {
  return `${site.whatsappUrl}?text=${encodeURIComponent(text)}`;
}
