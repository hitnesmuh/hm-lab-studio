export const site = {
  name: "HM Lab Studio",
  tagline: "Dirancang rapi, dibangun andal.",
  description:
    "Studio UI/UX & software di Bandung. Kami merancang dan membangun website, web app, dan aplikasi mobile untuk bisnis, startup, dan instansi, dari riset sampai rilis dalam satu tim.",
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
    { href: "/contact", label: "Kontak" },
  ],
} as const;
