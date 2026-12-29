import type { ServiceSlug } from "@/lib/estimate";

/**
 * Harga dasar kalkulator estimasi (/estimasi), dalam JUTA Rupiah.
 * Kisaran pasar studio di Indonesia, disetujui pemilik 2026-12-29.
 * Ubah angka di file ini saja: halaman, perhitungan, dan pesan ke form kontak ikut menyesuaikan.
 */

export type Range = readonly [min: number, max: number];

export type Tier = {
  id: string;
  label: string;
  hint: string;
  price: Range;
  weeks: Range;
};

export type AddOn = {
  id: string;
  label: string;
  /** Biaya tetap (juta) atau persentase dari subtotal layanan terkait. */
  price: Range | { percent: number };
  services: readonly ServiceSlug[];
};

export const tiers: Record<ServiceSlug, readonly Tier[]> = {
  "ui-ux-design": [
    { id: "dasar", label: "Dasar", hint: "Hingga 10 layar, satu alur utama", price: [5, 10], weeks: [2, 3] },
    { id: "menengah", label: "Menengah", hint: "10–30 layar, prototipe interaktif", price: [12, 25], weeks: [4, 6] },
    { id: "kompleks", label: "Kompleks", hint: "30+ layar, riset pengguna & design system", price: [30, 60], weeks: [7, 12] },
  ],
  "website-development": [
    { id: "landing", label: "Landing page", hint: "1–3 halaman, fokus konversi", price: [4, 8], weeks: [2, 3] },
    { id: "company-profile", label: "Company profile", hint: "5–12 halaman + CMS", price: [10, 20], weeks: [4, 6] },
    { id: "kompleks", label: "Kompleks", hint: "Banyak halaman, blog, integrasi sistem", price: [25, 50], weeks: [6, 10] },
  ],
  "web-app-development": [
    { id: "mvp", label: "MVP", hint: "Dashboard sederhana, 1–2 peran pengguna", price: [30, 60], weeks: [6, 10] },
    { id: "menengah", label: "Menengah", hint: "Multi-peran, laporan, integrasi API", price: [60, 120], weeks: [10, 16] },
    { id: "enterprise", label: "Enterprise", hint: "Sistem besar, alur bisnis kompleks", price: [120, 250], weeks: [16, 28] },
  ],
  "mobile-development": [
    { id: "mvp", label: "MVP", hint: "Satu platform atau fitur inti saja", price: [40, 80], weeks: [8, 12] },
    { id: "menengah", label: "Menengah", hint: "Android & iOS, backend & notifikasi", price: [80, 150], weeks: [12, 20] },
    { id: "kompleks", label: "Kompleks", hint: "Real-time, pembayaran, banyak integrasi", price: [150, 300], weeks: [20, 32] },
  ],
};

const dev = ["website-development", "web-app-development", "mobile-development"] as const;

export const addOns: readonly AddOn[] = [
  { id: "copywriting", label: "Penulisan konten (copywriting)", price: [2, 5], services: ["website-development"] },
  { id: "multi-bahasa", label: "Multi-bahasa", price: { percent: 15 }, services: dev },
  { id: "pembayaran", label: "Integrasi payment gateway", price: [5, 15], services: dev },
  { id: "integrasi", label: "Integrasi API / sistem pihak ketiga", price: [5, 15], services: dev },
  { id: "maintenance", label: "Maintenance 3 bulan setelah rilis", price: [3, 9], services: dev },
];

/** Timeline dipercepat: biaya naik karena tim ditambah, durasi lebih pendek. */
export const rush = { costPercent: 30, weeksFactor: 0.75 } as const;

/** Tambahan minggu per layanan ekstra, untuk koordinasi & tahapan berurutan. */
export const extraServiceWeeks = 2;
