import type { ServiceSlug } from "@/lib/content/types";
import { addOns, rush, tiers } from "@/content/pricing";
import { formatPrice, formatWeeks } from "@/lib/estimate";

/**
 * Artikel Insights (SEO long-tail + edukasi calon klien).
 * Aturan konten: edukatif, tanpa statistik/klaim hasil karangan. Harga & durasi hanya diambil dari
 * src/content/pricing.ts (kisaran resmi yang disetujui) agar selalu sama dengan kalkulator /estimasi.
 * Contoh proyek hanya merujuk studi kasus nyata di portofolio.
 */
export type InsightBlock =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] };

export interface Insight {
  slug: string;
  /** H1 + headline JSON-LD. */
  title: string;
  /** <title> bila berbeda dari H1 (maks ~45 karakter agar muat dengan brand). */
  seoTitle?: string;
  /** Meta description 120–160 karakter. */
  description: string;
  /** Paragraf pembuka (lead). */
  intro: string;
  published: string;
  updated?: string;
  category: string;
  sections: { heading: string; blocks: InsightBlock[] }[];
  /** Layanan terkait (CTA & tautan internal). */
  services: ServiceSlug[];
  /** Slug studi kasus yang relevan sebagai contoh nyata. */
  caseStudies: string[];
  /** Tombol ajakan di akhir artikel (mis. ke kalkulator estimasi). */
  cta?: { href: string; label: string };
}

/** Baris daftar harga satu layanan, mis. "Landing page (1–3 halaman, ...): Rp4–8 juta, 2–3 minggu". */
const tierLines = (slug: ServiceSlug) =>
  tiers[slug].map((t) => `${t.label} (${t.hint}): ${formatPrice(t.price)}, ${formatWeeks(t.weeks)}`);

const addOnLine = (id: string) => {
  const a = addOns.find((x) => x.id === id)!;
  return "percent" in a.price ? `${a.label}: +${a.price.percent}% dari biaya layanan terkait` : `${a.label}: +${formatPrice(a.price)}`;
};

export const insights: Insight[] = [
  {
    slug: "biaya-membuat-website-dan-aplikasi",
    title: "Berapa Biaya Membuat Website dan Aplikasi?",
    seoTitle: "Biaya Membuat Website & Aplikasi",
    description:
      "Kisaran biaya dan durasi pembuatan website, web app, aplikasi mobile, dan UI/UX design, plus faktor yang membuat biaya naik atau turun. Hitung estimasinya.",
    intro:
      "\"Berapa biayanya?\" hampir selalu menjadi pertanyaan pertama, dan jawaban jujurnya: tergantung scope. Agar Anda punya gambaran sebelum berdiskusi, berikut kisaran biaya yang kami pakai di kalkulator estimasi, beserta hal-hal yang membuat angkanya bergeser.",
    published: "2026-12-31",
    category: "Perencanaan Proyek",
    sections: [
      {
        heading: "Kisaran biaya pembuatan website",
        blocks: [
          { type: "ul", items: tierLines("website-development") },
          { type: "p", text: "Landing page cocok untuk kampanye atau produk tunggal. Company profile adalah pilihan paling umum untuk bisnis dan instansi, termasuk CMS agar konten bisa diperbarui sendiri. Kategori kompleks mencakup situs dengan banyak halaman, blog, atau integrasi ke sistem lain." },
        ],
      },
      {
        heading: "Kisaran biaya web app dan dashboard",
        blocks: [
          { type: "ul", items: tierLines("web-app-development") },
          { type: "p", text: "Biaya web app lebih tinggi karena ada database, aturan bisnis, hak akses per peran, dan pengujian per skenario data. Memulai dari MVP, yaitu fitur inti yang paling dibutuhkan, adalah cara paling aman untuk mengendalikan anggaran." },
        ],
      },
      {
        heading: "Kisaran biaya aplikasi mobile",
        blocks: [
          { type: "ul", items: tierLines("mobile-development") },
          { type: "p", text: "Aplikasi mobile membutuhkan backend, pengujian di berbagai perangkat, dan proses rilis ke Play Store serta App Store. Fitur seperti notifikasi, mode offline, pembayaran, atau data real-time menggeser proyek ke kategori yang lebih tinggi." },
        ],
      },
      {
        heading: "Kisaran biaya UI/UX design",
        blocks: [
          { type: "ul", items: tierLines("ui-ux-design") },
          { type: "p", text: "UI/UX design bisa diambil terpisah jika Anda sudah punya tim developer, atau digabung dengan development. Jika digabung, biaya keduanya dijumlahkan dan durasinya bertambah sekitar dua minggu per layanan untuk koordinasi." },
        ],
      },
      {
        heading: "Faktor yang membuat biaya naik atau turun",
        blocks: [
          { type: "ul", items: [
            "Jumlah halaman, layar, dan peran pengguna: semakin banyak, semakin besar desain dan pengujiannya.",
            "Integrasi: payment gateway, API pihak ketiga, atau sistem internal yang sudah ada.",
            "Kustomisasi desain: desain yang sepenuhnya baru membutuhkan waktu lebih lama daripada memakai design system yang sudah ada.",
            "Kesiapan konten: teks, foto, dan data yang belum siap sering menjadi penyebab jadwal mundur.",
            "Timeline: proyek bisa dipercepat dengan menambah orang di tim, tetapi biayanya ikut naik.",
          ] },
          { type: "p", text: "Beberapa kebutuhan tambahan yang paling sering diminta, dengan perkiraan biayanya:" },
          { type: "ul", items: [...["copywriting", "multi-bahasa", "pembayaran", "integrasi", "maintenance"].map(addOnLine), `Timeline dipercepat: biaya +${rush.costPercent}%, durasi sekitar ${Math.round((1 - rush.weeksFactor) * 100)}% lebih singkat`] },
        ],
      },
      {
        heading: "Cara menekan biaya tanpa mengorbankan kualitas",
        blocks: [
          { type: "ol", items: [
            "Tentukan satu tujuan utama untuk rilis pertama, lalu tunda fitur yang \"bagus jika ada\".",
            "Siapkan brief yang jelas: siapa penggunanya, masalah apa yang diselesaikan, dan contoh referensi yang Anda sukai.",
            "Siapkan konten lebih awal, terutama teks dan foto produk atau layanan.",
            "Bangun bertahap: mulai dari MVP, ukur hasilnya, lalu kembangkan berdasarkan data pemakaian.",
          ] },
        ],
      },
      {
        heading: "Angka ini estimasi, bukan harga final",
        blocks: [
          { type: "p", text: "Kisaran di atas membantu Anda menyiapkan anggaran. Harga final kami susun setelah sesi discovery singkat, berdasarkan scope yang disepakati bersama, sehingga Anda hanya membayar sesuai kebutuhan proyek. Coba kalkulator estimasi untuk menghitung kombinasi layanan Anda, lalu kirim hasilnya sebagai brief." },
        ],
      },
    ],
    services: ["website-development", "web-app-development", "mobile-development", "ui-ux-design"],
    caseStudies: ["piggy-money-manager", "dashboard-dinas-pmstp-sumedang", "profil-rsu-bahagia-makassar"],
    cta: { href: "/estimasi", label: "Hitung Estimasi Biaya" },
  },
  {
    slug: "website-vs-web-app",
    title: "Website atau Web App: Mana yang Dibutuhkan Bisnis Anda?",
    seoTitle: "Website vs Web App: Mana yang Anda Butuhkan?",
    description:
      "Perbedaan website dan web app dari sisi tujuan, fitur, dan proses pembuatannya, plus cara menentukan mana yang paling tepat untuk kebutuhan bisnis Anda.",
    intro:
      "Banyak proyek dimulai dengan kalimat \"kami butuh website\", padahal yang sebenarnya dibutuhkan adalah sistem untuk mengelola data dan pekerjaan tim. Memahami bedanya sejak awal membuat scope, biaya, dan jadwal lebih realistis.",
    published: "2026-12-23",
    category: "Perencanaan Proyek",
    sections: [
      {
        heading: "Website: menyampaikan informasi dan menarik calon pelanggan",
        blocks: [
          { type: "p", text: "Website berfokus pada konten. Tujuannya memperkenalkan bisnis, menjelaskan layanan atau produk, membangun kepercayaan, dan mengarahkan pengunjung untuk menghubungi Anda atau membeli." },
          { type: "ul", items: ["Company profile dan landing page kampanye", "Katalog produk dan toko online", "Portal informasi instansi atau sekolah", "Blog dan halaman artikel untuk SEO"] },
          { type: "p", text: "Ukuran keberhasilannya biasanya terkait pengunjung: apakah mudah ditemukan di Google, cepat dibuka di ponsel, dan jelas langkah berikutnya bagi calon pelanggan." },
        ],
      },
      {
        heading: "Web app: alat kerja yang dipakai berulang kali",
        blocks: [
          { type: "p", text: "Web app berfokus pada data dan alur kerja. Penggunanya login, memasukkan atau memproses data, lalu melihat hasilnya. Penggunanya sering kali tim internal, mitra, atau pelanggan yang sudah terdaftar." },
          { type: "ul", items: ["Dashboard dan sistem pelaporan internal", "Sistem pengajuan dan persetujuan, misalnya penggantian biaya", "Kasir, inventori, dan manajemen pesanan", "Platform pembelajaran (LMS) dan sistem keanggotaan"] },
          { type: "p", text: "Ukuran keberhasilannya terkait efisiensi: pekerjaan yang tadinya manual menjadi lebih cepat, data tercatat rapi, dan keputusan bisa diambil dari laporan yang akurat." },
        ],
      },
      {
        heading: "Perbedaan yang berpengaruh pada proyek",
        blocks: [
          { type: "ul", items: [
            "Pengguna: website untuk pengunjung umum; web app untuk pengguna yang login dengan hak akses berbeda.",
            "Konten vs data: website dikelola lewat CMS; web app membutuhkan database, aturan bisnis, dan validasi data.",
            "Desain: website menonjolkan visual dan pesan; web app menonjolkan alur kerja yang efisien dan minim kesalahan input.",
            "Pengujian: web app perlu diuji per peran pengguna dan per skenario data, sehingga tahap QA biasanya lebih panjang.",
            "Pemeliharaan: web app umumnya terus berkembang mengikuti proses bisnis, jadi rencana dukungan setelah rilis menjadi lebih penting.",
          ] },
        ],
      },
      {
        heading: "Cara menentukan mana yang Anda butuhkan",
        blocks: [
          { type: "p", text: "Jawab tiga pertanyaan ini secara jujur:" },
          { type: "ol", items: [
            "Siapa pengguna utamanya: calon pelanggan yang belum mengenal Anda, atau orang yang sudah punya akun dan tugas tertentu?",
            "Apa yang mereka lakukan: membaca dan menghubungi, atau memasukkan, mengubah, dan menyetujui data?",
            "Apa masalah yang ingin diselesaikan: kurang dikenal dan sulit ditemukan, atau pekerjaan internal yang lambat dan rawan salah?",
          ] },
          { type: "p", text: "Jika jawaban Anda condong ke yang pertama, website adalah titik awal yang tepat. Jika condong ke yang kedua, Anda membutuhkan web app. Banyak bisnis akhirnya membutuhkan keduanya: website publik untuk pemasaran dan web app untuk operasional, yang bisa dibangun bertahap." },
        ],
      },
      {
        heading: "Mulai dari kebutuhan, bukan dari istilah",
        blocks: [
          { type: "p", text: "Anda tidak perlu menentukan istilahnya sendiri. Ceritakan masalah dan tujuan bisnis Anda; pada tahap discovery kami membantu memetakan apakah solusinya berupa website, web app, aplikasi mobile, atau kombinasi, lengkap dengan prioritas fitur untuk rilis pertama." },
        ],
      },
    ],
    services: ["website-development", "web-app-development"],
    caseStudies: ["sistem-penggantian-biaya-sectoor", "profil-rsu-bahagia-makassar"],
  },
  {
    slug: "tahapan-membuat-aplikasi",
    title: "Tahapan Membuat Aplikasi: dari Ide sampai Rilis",
    seoTitle: "Tahapan Membuat Aplikasi dari Ide sampai Rilis",
    description:
      "Empat tahap membuat aplikasi atau website: discovery, desain UI/UX, development, serta rilis dan dukungan. Apa yang terjadi dan apa peran Anda di setiap tahap.",
    intro:
      "Proyek digital jarang gagal karena kurang ide. Lebih sering karena tahapannya tidak jelas: desain berubah saat development sudah berjalan, atau fitur penting baru ketahuan setelah rilis. Berikut alur kerja yang kami gunakan di setiap proyek.",
    published: "2026-12-23",
    category: "Proses Kerja",
    sections: [
      {
        heading: "1. Discovery: menyamakan tujuan sebelum menggambar apa pun",
        blocks: [
          { type: "p", text: "Tahap ini menjawab pertanyaan dasar: masalah apa yang diselesaikan, siapa penggunanya, apa batasan waktu dan anggarannya, serta sistem apa yang sudah ada. Hasilnya berupa scope tertulis dan penawaran yang jelas." },
          { type: "ul", items: ["Peran Anda: menjelaskan tujuan bisnis, proses yang berjalan saat ini, dan siapa yang mengambil keputusan.", "Hasil: daftar fitur yang diprioritaskan, perkiraan jadwal, dan penawaran biaya."] },
        ],
      },
      {
        heading: "2. Desain UI/UX: menguji ide sebelum dibangun",
        blocks: [
          { type: "p", text: "Alur pengguna dan wireframe disusun lebih dulu, lalu dikembangkan menjadi desain visual dan prototipe interaktif. Prototipe bisa diklik seperti aplikasi sungguhan, sehingga Anda dan calon pengguna bisa mencoba alurnya sebelum satu baris kode ditulis." },
          { type: "ul", items: ["Peran Anda: memberi masukan pada setiap putaran revisi dan menyiapkan aset seperti logo, foto, dan konten.", "Hasil: desain final dan spesifikasi yang siap diserahkan ke tim development."] },
          { type: "p", text: "Mengubah desain di tahap ini jauh lebih murah dibanding mengubah fitur yang sudah dibangun." },
        ],
      },
      {
        heading: "3. Development: membangun dengan standar yang terukur",
        blocks: [
          { type: "p", text: "Desain diterjemahkan menjadi kode: tampilan, logika bisnis, database, dan integrasi dengan layanan lain. Pekerjaan dibagi per milestone agar progres bisa Anda pantau secara berkala." },
          { type: "ul", items: ["Peran Anda: meninjau hasil di setiap milestone dan menyiapkan akses ke sistem atau layanan pihak ketiga yang dibutuhkan.", "Hasil: aplikasi yang sudah diuji fungsi, tampilan di berbagai ukuran layar, performa, keamanan, dan aksesibilitas."] },
        ],
      },
      {
        heading: "4. Rilis & dukungan: peluncuran bukan akhir proyek",
        blocks: [
          { type: "p", text: "Aplikasi dipasang di server production, domain dan email dikonfigurasi, lalu dipantau setelah dipakai pengguna sungguhan. Masa garansi perbaikan bug dan opsi pemeliharaan berkelanjutan disepakati sejak awal proyek." },
          { type: "ul", items: ["Peran Anda: melakukan uji penerimaan (UAT) dan mengumpulkan masukan pengguna pertama.", "Hasil: produk yang berjalan di production dan daftar pengembangan untuk tahap berikutnya."] },
        ],
      },
      {
        heading: "Berapa lama prosesnya?",
        blocks: [
          { type: "p", text: "Durasi bergantung pada ruang lingkup, kompleksitas fitur, integrasi, dan kecepatan feedback. Sebagai gambaran umum di proyek kami:" },
          { type: "ul", items: ["Landing page atau company profile ringkas: sekitar 2–4 minggu.", "Website multi-halaman dengan custom UI/UX dan CMS: sekitar 4–8 minggu.", "Aplikasi atau sistem dengan alur yang lebih kompleks: ditentukan setelah discovery, dibagi per milestone."] },
        ],
      },
    ],
    services: ["ui-ux-design", "web-app-development", "mobile-development"],
    caseStudies: ["kasir-tantri", "lms-diagnos"],
  },
  {
    slug: "cara-menyiapkan-brief-proyek-website",
    title: "Cara Menyiapkan Brief Proyek Website & Aplikasi",
    seoTitle: "Cara Menyiapkan Brief Proyek Website & Aplikasi",
    description:
      "Checklist brief proyek website dan aplikasi: tujuan, pengguna, fitur, konten, referensi, dan tenggat, agar estimasi biaya dan jadwal lebih akurat.",
    intro:
      "Estimasi biaya dan jadwal hanya seakurat informasi yang diterima. Brief tidak harus panjang atau teknis; yang penting menjawab pertanyaan yang tepat. Gunakan checklist berikut sebelum menghubungi vendor mana pun.",
    published: "2026-12-23",
    category: "Perencanaan Proyek",
    sections: [
      {
        heading: "1. Tujuan bisnis",
        blocks: [
          { type: "p", text: "Tuliskan satu atau dua kalimat tentang apa yang ingin dicapai, bukan fitur yang diinginkan. Contoh: \"calon pasien bisa menemukan jadwal dokter dan menghubungi kami dari ponsel\" lebih berguna daripada \"butuh website dengan menu jadwal\"." },
        ],
      },
      {
        heading: "2. Siapa penggunanya",
        blocks: [
          { type: "ul", items: ["Pengunjung umum, pelanggan terdaftar, atau tim internal?", "Perangkat yang paling sering dipakai: ponsel atau komputer?", "Apakah ada peran berbeda, misalnya admin, staf, dan atasan yang menyetujui?"] },
        ],
      },
      {
        heading: "3. Fitur, dibagi menjadi wajib dan nanti",
        blocks: [
          { type: "p", text: "Pisahkan fitur yang harus ada saat rilis pertama dari fitur yang bisa menyusul. Pemisahan ini adalah cara paling efektif untuk menjaga anggaran dan jadwal tetap terkendali." },
        ],
      },
      {
        heading: "4. Sistem dan konten yang sudah ada",
        blocks: [
          { type: "ul", items: ["Website lama, domain, dan hosting yang sedang dipakai", "Sistem lain yang perlu terhubung, misalnya pembayaran, ERP, atau spreadsheet internal", "Konten yang sudah siap: logo, panduan brand, foto produk, dan teks", "Siapa yang akan mengelola konten setelah rilis"] },
        ],
      },
      {
        heading: "5. Referensi dan batasan",
        blocks: [
          { type: "ul", items: ["Dua atau tiga contoh website atau aplikasi yang Anda sukai, beserta alasannya", "Tenggat yang tidak bisa digeser, misalnya peluncuran produk atau awal tahun ajaran", "Kisaran anggaran, agar solusi yang diusulkan realistis sejak awal"] },
          { type: "p", text: "Menyebutkan kisaran anggaran bukan berarti harus memakai semuanya. Informasi ini membantu kami mengusulkan cakupan yang paling bernilai dalam batas tersebut." },
        ],
      },
      {
        heading: "Contoh brief singkat",
        blocks: [
          { type: "p", text: "Brief yang baik bisa muat dalam beberapa paragraf. Contoh untuk sebuah klinik:" },
          { type: "ul", items: [
            "Tujuan: pasien bisa melihat layanan dan jadwal dokter, lalu membuat janji temu dari ponsel tanpa harus menelepon.",
            "Pengguna: pasien umum (mayoritas dari ponsel) dan dua staf admin yang mengelola jadwal.",
            "Wajib saat rilis: halaman layanan, jadwal dokter, form janji temu, dan notifikasi ke admin.",
            "Bisa menyusul: akun pasien dan riwayat kunjungan.",
            "Yang sudah ada: logo, foto gedung, dan domain; jadwal masih dicatat di spreadsheet.",
            "Tenggat: sebelum pembukaan cabang baru, sekitar tiga bulan lagi.",
          ] },
          { type: "p", text: "Dari brief seperti ini, kami sudah bisa memperkirakan jenis solusi, tahapan, dan pertanyaan lanjutan yang perlu dijawab di sesi discovery." },
        ],
      },
      {
        heading: "Kesalahan umum saat menyusun brief",
        blocks: [
          { type: "ul", items: [
            "Menulis daftar fitur yang sangat panjang tanpa prioritas, sehingga semua terlihat sama penting.",
            "Menyalin fitur kompetitor tanpa memastikan pengguna Anda benar-benar membutuhkannya.",
            "Tidak menyebut siapa yang akan mengelola sistem setelah rilis.",
            "Melupakan konten: desain bisa selesai, tetapi website tertunda karena teks dan foto belum siap.",
          ] },
        ],
      },
      {
        heading: "Belum lengkap? Tidak masalah",
        blocks: [
          { type: "p", text: "Brief tidak harus sempurna. Kirim apa yang sudah Anda ketahui lewat form kontak atau WhatsApp; sisanya kami lengkapi bersama di tahap discovery. Kami membalas dalam 1x24 jam kerja, tanpa komitmen." },
        ],
      },
    ],
    services: ["website-development", "web-app-development"],
    caseStudies: [],
  },
  {
    slug: "pentingnya-ui-ux-sebelum-development",
    title: "Kenapa UI/UX Design Dikerjakan Sebelum Development?",
    seoTitle: "Kenapa UI/UX Design Dikerjakan Sebelum Coding?",
    description:
      "Alasan desain UI/UX sebaiknya selesai sebelum development dimulai: revisi lebih murah, scope lebih jelas, dan aplikasi lebih mudah dipakai pengguna sungguhan.",
    intro:
      "Godaan untuk langsung menulis kode itu besar, terutama saat tenggat sudah dekat. Namun di hampir setiap proyek, waktu yang dihabiskan untuk desain UI/UX di depan menghemat waktu yang jauh lebih banyak di belakang.",
    published: "2026-12-23",
    category: "UI/UX",
    sections: [
      {
        heading: "UI dan UX bukan hal yang sama",
        blocks: [
          { type: "p", text: "UX (user experience) membahas alur: langkah apa yang dilalui pengguna, informasi apa yang mereka butuhkan, dan di mana mereka bisa bingung. UI (user interface) membahas tampilan: tata letak, warna, tipografi, dan komponen. Keduanya dirancang bersama, tetapi UX selalu didahulukan." },
        ],
      },
      {
        heading: "Revisi di desain jauh lebih murah",
        blocks: [
          { type: "p", text: "Memindahkan tombol atau mengubah urutan langkah di prototipe hanya butuh beberapa menit. Mengubah hal yang sama setelah dibangun bisa berarti mengubah tampilan, logika, database, dan pengujian sekaligus." },
        ],
      },
      {
        heading: "Scope menjadi jelas untuk semua pihak",
        blocks: [
          { type: "p", text: "Desain yang lengkap berfungsi sebagai spesifikasi visual. Anda, tim development, dan pemangku kepentingan lain melihat hal yang sama, sehingga perdebatan \"bukan ini yang saya maksud\" berkurang drastis." },
          { type: "ul", items: ["Setiap layar dan kondisinya terdokumentasi: kosong, memuat, berhasil, dan gagal", "Komponen dirancang konsisten sehingga development lebih cepat", "Estimasi pekerjaan development menjadi lebih akurat"] },
        ],
      },
      {
        heading: "Bisa diuji ke pengguna sungguhan",
        blocks: [
          { type: "p", text: "Prototipe interaktif bisa dicoba oleh calon pengguna sebelum aplikasi dibangun. Masalah seperti label yang membingungkan atau langkah yang terlalu panjang terungkap lebih awal, saat masih mudah diperbaiki." },
        ],
      },
      {
        heading: "Apa saja hasil tahap UI/UX?",
        blocks: [
          { type: "p", text: "Di akhir tahap desain, Anda tidak hanya menerima gambar tampilan. Hasil yang biasanya diserahkan:" },
          { type: "ul", items: [
            "Peta alur pengguna (user flow) untuk setiap tugas utama",
            "Wireframe yang menunjukkan struktur dan prioritas informasi di setiap layar",
            "Desain visual final untuk ponsel dan desktop",
            "Prototipe interaktif yang bisa dicoba dan dibagikan ke pemangku kepentingan",
            "Komponen dan panduan gaya (warna, tipografi, tombol, form) sebagai acuan development",
          ] },
          { type: "p", text: "Hasil ini menjadi acuan bersama bagi tim development, termasuk saat fitur baru ditambahkan di kemudian hari." },
        ],
      },
      {
        heading: "Tanda proyek Anda butuh tahap desain yang lebih matang",
        blocks: [
          { type: "ul", items: [
            "Penggunanya beragam, misalnya pelanggan, staf, dan admin dengan kebutuhan berbeda",
            "Ada alur panjang seperti pendaftaran, pembayaran, atau persetujuan berjenjang",
            "Aplikasi lama sering dikeluhkan sulit dipakai atau membuat salah input",
            "Keputusan melibatkan banyak pihak yang perlu melihat bentuk produk sebelum menyetujui anggaran",
          ] },
        ],
      },
      {
        heading: "Desain saja juga bisa",
        blocks: [
          { type: "p", text: "Jika Anda sudah punya tim developer, layanan UI/UX Design bisa diambil terpisah. Sebagian besar proyek di portofolio kami adalah pekerjaan UI/UX Design: riset, wireframe, hingga desain antarmuka yang siap diserahkan ke tim developer Anda." },
        ],
      },
    ],
    services: ["ui-ux-design"],
    caseStudies: ["e-commerce-neo-group", "aplikasi-pelanggan-tantri"],
  },
];
