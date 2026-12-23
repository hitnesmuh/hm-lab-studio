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

/** FAQ umum (halaman /faq): gabungan FAQ layanan + pertanyaan seputar cara kerja. Semua jawaban berbasis fakta situs. */
export const generalFaq: FaqItem[] = [
  {
    question: "Layanan apa saja yang disediakan HITS Digital Studio?",
    answer: ["Kami menyediakan empat layanan yang bisa diambil terpisah atau sekaligus:"],
    bullets: ["UI/UX Design", "Website Development", "Web App Development", "Mobile Development"],
  },
  {
    question: "Apakah bisa hanya memesan desain UI/UX tanpa development?",
    answer: [
      "Bisa. Sebagian besar proyek di portofolio kami adalah pekerjaan UI/UX Design: riset, wireframe, hingga desain antarmuka siap serah ke tim developer Anda.",
    ],
  },
  {
    question: "Apakah melayani klien di luar Bandung?",
    answer: [
      "Ya. Studio kami berbasis di Bandung, dan kami juga menangani klien dari kota lain, misalnya RSU Bahagia Makassar dan Kabupaten Sumedang. Diskusi dan koordinasi proyek bisa dilakukan secara online.",
    ],
  },
  {
    question: "Bagaimana tahapan kerjanya?",
    answer: ["Setiap proyek berjalan dalam empat tahap yang jelas:"],
    bullets: [
      "Discovery: memahami tujuan bisnis, pengguna, dan batasan, lalu menyusun scope dan penawaran.",
      "Desain UI/UX: wireframe dan prototipe interaktif yang bisa Anda uji dan beri masukan.",
      "Development: pengembangan dengan standar performa, keamanan, dan aksesibilitas.",
      "Rilis & Dukungan: peluncuran, lalu perbaikan dan pengembangan lanjutan sesuai kesepakatan.",
    ],
  },
  {
    question: "Teknologi apa yang digunakan?",
    answer: [
      "Kami memilih teknologi sesuai kebutuhan proyek. Yang biasa kami gunakan antara lain Figma untuk desain; Next.js, React, Vue.js, dan Laravel untuk web; Flutter untuk aplikasi mobile; serta MySQL, Firebase, Docker, dan AWS untuk data dan infrastruktur.",
    ],
  },
  {
    question: "Bagaimana cara memulai proyek?",
    answer: [
      "Isi form inquiry di halaman Kontak atau chat kami lewat WhatsApp. Ceritakan tujuan, target pengguna, dan tenggat waktu Anda; kami membalas dalam 1x24 jam kerja dengan langkah awal yang jelas, tanpa komitmen.",
    ],
  },
];

