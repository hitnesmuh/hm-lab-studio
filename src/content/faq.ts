export interface FaqItem {
  question: string;
  answer: string[];
  bullets?: string[];
}

export const servicesFaq: FaqItem[] = [
  {
    question: "Berapa lama durasi pengerjaan layanan di HITS Digital Studio?",
    answer: [
      "Durasi pengerjaan sangat bergantung pada ruang lingkup, kompleksitas fitur/desain, kebutuhan integrasi CMS atau sistem, serta kecepatan feedback dan kesiapan aset dari klien. Sebagai gambaran umum:",
    ],
    bullets: [
      "Landing page / company profile ringkas: sekitar 2–4 minggu.",
      "Website multi-halaman dengan custom UI/UX, animasi, dan integrasi CMS: sekitar 4–8 minggu.",
      "Produk digital, aplikasi, atau sistem dengan alur yang lebih kompleks: disesuaikan berdasarkan hasil discovery dan milestone proyek.",
    ],
  },
  {
    question: "Berapa estimasi biaya untuk menggunakan layanan HITS Digital Studio?",
    answer: [
      "Biaya proyek ditentukan secara transparan berdasarkan scope pekerjaan, tingkat kustomisasi desain & engineering, integrasi teknis yang dibutuhkan, serta timeline pengerjaan. Kami tidak mematok satu harga pukul rata agar klien hanya membayar sesuai kebutuhan aktual proyeknya.",
      "Setelah sesi discovery singkat, HITS Digital Studio akan menyusun rincian scope dan penawaran biaya yang jelas sebelum pekerjaan dimulai.",
    ],
  },
  {
    question: "Apakah ada dukungan setelah rilis (post-launch support)?",
    answer: [
      "Ya. Setelah website atau produk digital rilis ke production, HITS Digital Studio menyediakan masa transisi/garansi perbaikan bug sesuai kesepakatan di awal proyek, serta opsi post-launch support berkelanjutan (seperti maintenance, pembaruan konten/fitur, optimasi performa/SEO, dan pendampingan teknis) yang dapat disesuaikan dengan kebutuhan operasional tim Anda.",
    ],
  },
];
