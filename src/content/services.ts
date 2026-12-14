import type { Service } from "@/lib/content/types";

export const services: Service[] = [
  {
    slug: "ui-ux-design",
    name: "UI/UX Design",
    shortName: "UI/UX",
    summary: "Antarmuka yang intuitif, dibangun dari riset pengguna.",
    seoTitle: "Jasa UI/UX Design di Bandung",
    seoDescription:
      "Jasa UI/UX design di Bandung: riset pengguna, wireframe, prototipe, dan design system agar produk digital Anda mudah dipakai dan siap dikembangkan.",
    problem:
      "Produk yang sulit dipahami membuat pengguna pergi sebelum melihat nilainya. Kami merancang alur yang jelas sejak awal.",
    scope: ["Riset & audit UX", "Information architecture & wireframe", "Prototipe interaktif", "Design system"],
    deliverables: ["File Figma siap handoff", "Prototipe yang bisa diuji", "Dokumentasi komponen"],
  },
  {
    slug: "website-development",
    name: "Website Development",
    shortName: "Website",
    summary: "Website cepat dan SEO-friendly yang mewakili brand Anda.",
    seoTitle: "Jasa Pembuatan Website di Bandung",
    seoDescription:
      "Jasa pembuatan website di Bandung untuk company profile dan landing page: cepat, SEO-friendly, dan mudah dikelola. Dari desain sampai online, satu tim.",
    problem:
      "Website lambat dan sulit diperbarui menghilangkan calon klien. Kami membangun situs yang cepat, rapi, dan mudah dikelola.",
    scope: ["Company profile & landing page", "Integrasi CMS", "SEO teknis", "Optimasi performa"],
    deliverables: ["Website siap rilis", "Panduan pengelolaan konten", "Laporan Lighthouse"],
  },
  {
    slug: "web-app-development",
    name: "Web App Development",
    shortName: "Web App",
    summary: "Dashboard dan sistem internal yang aman dan skalabel.",
    seoTitle: "Jasa Pembuatan Web App & Dashboard",
    seoDescription:
      "Jasa pembuatan web app, dashboard, dan sistem informasi yang aman dan skalabel untuk operasional bisnis dan instansi. Diskusikan kebutuhan Anda.",
    problem:
      "Proses manual dan spreadsheet yang tersebar memperlambat tim. Kami membangun sistem yang menyatukan alur kerja Anda.",
    scope: ["Dashboard & sistem internal", "Integrasi API", "Autentikasi & hak akses", "Arsitektur skalabel"],
    deliverables: ["Aplikasi web produksi", "Dokumentasi API", "Serah terima kode"],
  },
  {
    slug: "mobile-development",
    name: "Mobile Development",
    shortName: "Mobile",
    summary: "Aplikasi Android & iOS dari desain sampai rilis.",
    seoTitle: "Jasa Pembuatan Aplikasi Mobile",
    seoDescription:
      "Jasa pembuatan aplikasi mobile Android dan iOS, dari desain UI/UX, development, sampai rilis ke Play Store dan App Store. Konsultasikan ide aplikasi Anda.",
    problem:
      "Aplikasi yang lambat dan sering crash merusak kepercayaan pengguna. Kami membangun aplikasi yang stabil dan nyaman dipakai.",
    scope: ["Aplikasi Android & iOS", "Desain mobile-first", "Integrasi backend", "Rilis ke store"],
    deliverables: ["Aplikasi di Play Store & App Store", "Source code", "Panduan rilis"],
  },
];
