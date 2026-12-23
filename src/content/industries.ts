import type { ServiceSlug } from "@/lib/content/types";

/**
 * Landing page per industri (SEO long-tail). Semua klaim merujuk ke studi kasus nyata di portofolio;
 * tidak ada angka atau hasil karangan. Tambah slug studi kasus di `caseStudies` saat portofolio bertambah.
 */
export interface Industry {
  slug: string;
  /** Nama singkat (breadcrumb, kartu, footer). */
  name: string;
  /** Judul H1 + <title>; kata terakhir diberi highlight. Maks ~45 karakter. */
  seoTitle: string;
  seoDescription: string;
  intro: string;
  /** Kebutuhan umum di industri ini (bukan klaim hasil). */
  needs: { title: string; text: string }[];
  /** Solusi yang kami bangun, masing-masing tertaut ke layanan. */
  solutions: { title: string; text: string; service: ServiceSlug }[];
  caseStudies: string[];
}

export const industries: Industry[] = [
  {
    slug: "kesehatan",
    name: "Kesehatan & Klinik",
    seoTitle: "Jasa Pembuatan Website & Aplikasi Kesehatan",
    seoDescription:
      "Website rumah sakit, sistem laboratorium, LMS, dan e-commerce produk kesehatan. Lihat studi kasus Diagnos, RSU Bahagia, dan Neo Group dari HITS Digital Studio.",
    intro:
      "Kami merancang dan membangun produk digital untuk laboratorium, rumah sakit, dan brand kesehatan: dari website profil yang informatif sampai sistem internal yang dipakai tim setiap hari.",
    needs: [
      { title: "Informasi layanan yang mudah ditemukan", text: "Pasien perlu cepat menemukan layanan, jadwal, lokasi, dan kontak, terutama dari ponsel." },
      { title: "Alur kerja internal yang tertata", text: "Data pemeriksaan, pesanan, dan hasil perlu tercatat rapi agar tim tidak bergantung pada pencatatan manual." },
      { title: "Penjualan produk kesehatan secara online", text: "Katalog, keranjang, dan pengelolaan pesanan yang jelas untuk pelanggan maupun admin." },
    ],
    solutions: [
      { title: "Website profil rumah sakit & klinik", text: "Struktur informasi layanan yang jelas dan responsif.", service: "website-development" },
      { title: "Sistem laboratorium & dashboard internal", text: "Aplikasi web untuk mengelola alur pemeriksaan dan data operasional.", service: "web-app-development" },
      { title: "E-commerce & LMS kesehatan", text: "Toko online dan platform pembelajaran untuk brand kesehatan.", service: "ui-ux-design" },
    ],
    caseStudies: ["laboratorium-klinis-diagnos", "lms-diagnos", "e-commerce-diagnos", "profil-rsu-bahagia-makassar", "e-commerce-neo-group", "cms-neo-group"],
  },
  {
    slug: "e-commerce",
    name: "E-Commerce & Retail",
    seoTitle: "Jasa Pembuatan Website E-Commerce",
    seoDescription:
      "Toko online, CMS produk, dan sistem reseller untuk brand fashion, elektronik, dan kesehatan. Lihat studi kasus Kawit Fashion, BT-ACC, CLENP, dan Soltech.",
    intro:
      "Kami membangun toko online dan sistem pengelolaan produk untuk brand yang ingin menjual langsung ke pelanggan, lengkap dengan dashboard admin untuk tim internal.",
    needs: [
      { title: "Katalog yang mudah dijelajahi", text: "Pelanggan perlu menemukan produk, membandingkan varian, dan checkout tanpa bingung." },
      { title: "Pengelolaan produk & pesanan", text: "Tim perlu memperbarui stok, harga, dan konten produk sendiri tanpa bantuan developer." },
      { title: "Jaringan reseller", text: "Brand dengan reseller atau dropshipper butuh alur pendaftaran dan pemesanan yang terpisah." },
    ],
    solutions: [
      { title: "Desain UI/UX toko online", text: "Alur belanja dari katalog hingga checkout yang dirancang untuk ponsel.", service: "ui-ux-design" },
      { title: "Website e-commerce", text: "Toko online yang cepat dan siap dikembangkan.", service: "website-development" },
      { title: "CMS & dashboard admin", text: "Pengelolaan produk, pesanan, dan konten oleh tim Anda sendiri.", service: "web-app-development" },
    ],
    caseStudies: ["e-commerce-kawit-fashion", "cms-kawit-fashion", "e-commerce-bt-acc", "e-commerce-clenp-indonesia", "e-commerce-soltech-indonesia", "profil-satu-seller"],
  },
  {
    slug: "f-and-b",
    name: "Restoran & F&B",
    seoTitle: "Aplikasi Kasir & Pemesanan Online Restoran",
    seoDescription:
      "Sistem kasir (POS), menu QR, pemesanan online, dan aplikasi pelanggan untuk restoran dan kafe. Lihat studi kasus Tantri dari HITS Digital Studio di Bandung.",
    intro:
      "Kami merancang sistem untuk bisnis kuliner: kasir, menu QR, pemesanan online, sampai aplikasi pelanggan, agar operasional di dapur dan kasir berjalan lebih tertata.",
    needs: [
      { title: "Transaksi kasir yang cepat", text: "Kasir perlu mencatat pesanan, pembayaran, dan split bill tanpa antrean panjang." },
      { title: "Pemesanan langsung dari meja", text: "Pelanggan bisa memesan lewat menu QR, pesanan langsung masuk ke dapur." },
      { title: "Hubungan dengan pelanggan", text: "Aplikasi pelanggan untuk pemesanan ulang, promo, dan program loyalitas." },
    ],
    solutions: [
      { title: "Sistem kasir (POS)", text: "Desain alur kasir multi-perangkat untuk restoran dan kafe.", service: "ui-ux-design" },
      { title: "Menu QR & pemesanan online", text: "Pemesanan dari meja atau dari rumah yang terhubung ke operasional.", service: "web-app-development" },
      { title: "Aplikasi pelanggan", text: "Aplikasi mobile untuk pemesanan dan loyalitas pelanggan.", service: "mobile-development" },
    ],
    caseStudies: ["kasir-tantri", "menu-qr-pemesanan-online-tantri", "aplikasi-pelanggan-tantri"],
  },
  {
    slug: "pendidikan",
    name: "Pendidikan & Olahraga",
    seoTitle: "Jasa Pembuatan LMS & Website Pendidikan",
    seoDescription:
      "LMS, website sekolah, kursus online, dan sistem event olahraga. Lihat studi kasus OlaEdu, Diagnos, dan Yayasan CBI Sport dari HITS Digital Studio di Bandung.",
    intro:
      "Kami membangun platform belajar online, website lembaga pendidikan, dan sistem untuk penyelenggaraan program olahraga, dari pendaftaran hingga pengelolaan peserta.",
    needs: [
      { title: "Materi belajar yang mudah diakses", text: "Peserta perlu mengakses kelas, materi, dan progres belajar dari mana saja." },
      { title: "Pendaftaran & pengelolaan peserta", text: "Lembaga perlu mengelola pendaftaran, jadwal, dan data peserta di satu tempat." },
      { title: "Profil lembaga yang meyakinkan", text: "Calon peserta dan orang tua mencari informasi program sebelum mendaftar." },
    ],
    solutions: [
      { title: "LMS & kursus online", text: "Platform kelas, materi, dan progres belajar.", service: "web-app-development" },
      { title: "Website sekolah & yayasan", text: "Profil lembaga dan informasi program yang jelas.", service: "website-development" },
      { title: "Sistem event & keuangan", text: "Pendaftaran event, peserta, dan pencatatan keuangan program.", service: "ui-ux-design" },
    ],
    caseStudies: ["olaedu-pejuang-edukasi", "lms-diagnos", "sports-school-cbi", "sistem-event-olahraga-cbi", "profil-yayasan-cbi-sport", "sistem-keuangan-cbi"],
  },
];
