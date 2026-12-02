import type { CaseStudy, ProjectCategory, ServiceSlug } from "@/lib/content/types";

// Sumber: Figma "Fortacs Company Profile" → halaman Projects & Detail Projects.
// Hanya proyek Sistem Penggantian Biaya (Sectoor) yang punya detail di Figma; sisanya [TBD].
// Jangan isi metrik yang belum dikonfirmasi klien.

const cover = (slug: string) => `/images/works/works-${slug}-cover-1200x780.webp`;

const servicesFor = (categories: ProjectCategory[]): ServiceSlug[] => {
  // Pemetaan kategori → layanan (untuk "Karya terkait" di halaman layanan).
  const set = new Set<ServiceSlug>(["ui-ux-design"]);
  for (const c of categories) {
    if (c === "Aplikasi Seluler") set.add("mobile-development");
    else if (c === "Profil Perusahaan") set.add("website-development");
    else set.add("web-app-development");
  }
  return [...set];
};

type Stub = { slug: string; title: string; client: string; categories: ProjectCategory[]; cover?: string };

const stub = ({ slug, title, client, categories, cover: c }: Stub): CaseStudy => ({
  slug,
  title,
  client,
  categories,
  industry: "[TBD: Industri]",
  year: "[TBD]",
  services: servicesFor(categories),
  summary: "[TBD: Satu kalimat hasil proyek]",
  challenge: "[TBD: Masalah bisnis atau pengguna sebelum proyek, 80–120 kata]",
  approach: "[TBD: Riset, keputusan desain, dan pilihan teknis, 120–200 kata]",
  solution: "[TBD: Fitur utama, 100–150 kata]",
  results: [{ label: "[TBD: Metrik]", value: "[TBD]" }],
  stack: [],
  cover: c,
});

export const caseStudies: CaseStudy[] = [
  {
    slug: "sistem-penggantian-biaya-sectoor",
    title: "Sistem Penggantian Biaya",
    client: "PT Sectoor Indonesia",
    categories: ["Aplikasi Situs Web"],
    industry: "Logistik & Kurir",
    year: "[TBD]",
    services: ["ui-ux-design", "web-app-development"],
    summary:
      "Platform pengajuan, persetujuan, dan pelacakan penggantian biaya operasional untuk kurir dan karyawan lapangan.",
    challenge:
      "Kurir dan karyawan lapangan mengeluarkan biaya operasional seperti tol, bahan bakar, parkir, dan pembelian terkait pengiriman. Proses klaimnya membutuhkan pencatatan dan bukti yang rapi agar bisa disetujui dan diserahterimakan dengan cepat.",
    approach:
      "Sistem dirancang sebagai platform berbasis web yang menyederhanakan pengajuan penggantian biaya. Pengguna mencatat pengeluaran dan mengirim klaim beserta bukti langsung dari perangkat seluler atau desktop, dengan alur persetujuan dan akses yang dibedakan per peran.",
    solution:
      "Sistem ini meningkatkan efisiensi, mengurangi pekerjaan administrasi manual, dan memastikan transparansi dalam penggantian biaya operasional, disesuaikan dengan kebutuhan tim kurir yang bergerak cepat.",
    features: [
      "Formulir Pengajuan Cepat — mencatat detail biaya dan mengunggah foto bukti.",
      "Alur Persetujuan — pelacakan status otomatis melalui tahap persetujuan supervisor dan keuangan.",
      "Pelacakan Serah Terima Dokumen — mengelola penyerahan bukti fisik bila diperlukan.",
      "Akses Berbasis Peran — tampilan dan akses terpisah untuk kurir, approver, dan tim keuangan.",
      "Dasbor & Riwayat — pembaruan status klaim dan akses ke pengajuan sebelumnya secara real-time.",
    ],
    deliverables: ["UI/UX Design", "Sistem Penggantian Biaya untuk Kurir", "Cloud Hosting & Domain", "Dukungan dan Pemeliharaan"],
    results: [{ label: "[TBD: Metrik]", value: "[TBD]" }],
    stack: ["Figma", "FigJam", "Tailwind CSS", "React", "Vue.js", "Spreadsheet"],
    cover: cover("sectoor-reimbursement"),
  },
  stub({
    slug: "cms-penggantian-biaya-sectoor",
    title: "Sistem Penggantian Biaya CMS",
    client: "PT Sectoor Indonesia",
    categories: ["Informasi Sistem"],
    cover: cover("sectoor-reimbursement-cms"),
  }),
  stub({ slug: "e-commerce-neo-group", title: "E-Commerce", client: "Neo Group", categories: ["E-Commerce"], cover: cover("neo-group-ecommerce") }),
  stub({ slug: "cms-neo-group", title: "CMS", client: "Neo Group", categories: ["Informasi Sistem"], cover: cover("neo-group-cms") }),
  stub({
    slug: "multi-level-marketing-neo-group",
    title: "Multi Level Marketing",
    client: "Neo Group",
    categories: ["Aplikasi Situs Web"],
    cover: cover("neo-group-mlm"),
  }),
  stub({
    slug: "dashboard-dinas-pmstp-sumedang",
    title: "Dashboard Dinas PMSTP",
    client: "Kabupaten Sumedang",
    categories: ["Informasi Sistem"],
    cover: cover("pmstp-sumedang-dashboard"),
  }),
  stub({ slug: "lms-diagnos", title: "Sistem Manajemen Pembelajaran", client: "Diagnos", categories: ["Sistem Manajemen Pembelajaran"], cover: "/images/works/works-lms-diagnos-cover-600x390.webp" }),
  stub({ slug: "e-commerce-diagnos", title: "E-Commerce", client: "Diagnos", categories: ["E-Commerce"], cover: "/images/works/works-e-commerce-diagnos-cover-600x390.webp" }),
  stub({ slug: "laboratorium-klinis-diagnos", title: "Laboratorium Klinis", client: "Diagnos", categories: ["Profil Perusahaan"], cover: "/images/works/works-laboratorium-klinis-diagnos-cover-600x390.webp" }),
  stub({ slug: "aplikasi-pelanggan-tantri", title: "Aplikasi Pelanggan", client: "Tantri", categories: ["Aplikasi Seluler"], cover: "/images/works/works-aplikasi-pelanggan-tantri-cover-600x390.webp" }),
  stub({ slug: "menu-qr-pemesanan-online-tantri", title: "Menu QR & Pemesanan Online", client: "Tantri", categories: ["Aplikasi Situs Web"], cover: "/images/works/works-menu-qr-pemesanan-online-tantri-cover-600x390.webp" }),
  stub({
    slug: "kasir-tantri",
    title: "Tempat Penjualan (Kasir)",
    client: "Tantri",
    categories: ["Aplikasi Seluler", "Aplikasi Situs Web"],
    // Ilustrasi cover dibuat HM Lab dengan referensi visual tantri.id (bukan tangkapan layar produk).
    cover: cover("kasir-tantri"),
  }),
];
