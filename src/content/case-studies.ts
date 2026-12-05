import type { CaseStudy } from "@/lib/content/types";

// Sumber: Figma "Fortacs Company Profile" → halaman Projects & Detail Projects.
// Proyek Sistem Penggantian Biaya (Sectoor) punya detail di Figma; proyek lain ditulis
// hanya dari yang terlihat di layar desainnya (spesifikasi HM-UIUX). Tahun dari pemilik
// (2026-12-05). "Hasil" berisi fakta lingkup dari data case study, bukan metrik kinerja —
// metrik dan stack jangan diisi tanpa konfirmasi klien.
// Layanan mengikuti pemetaan kategori: Aplikasi Seluler → mobile-development,
// Profil Perusahaan → website-development, lainnya → web-app-development (+ ui-ux-design).

const cover = (slug: string) => `/images/works/works-${slug}-cover-1200x780.webp`;

export const caseStudies: CaseStudy[] = [
  {
    slug: "sistem-penggantian-biaya-sectoor",
    title: "Sistem Penggantian Biaya",
    client: "PT Sectoor Indonesia",
    categories: ["Aplikasi Situs Web"],
    industry: "Logistik & Kurir",
    year: "2025",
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
    results: [
      { label: "Lingkup", value: "UI/UX + Web App" },
      { label: "Fitur utama", value: "5 fitur" },
      { label: "Platform", value: "Web responsif" },
    ],
    stack: ["Figma", "FigJam", "Tailwind CSS", "React", "Vue.js", "Spreadsheet"],
    cover: cover("sectoor-reimbursement"),
  },
  {
    slug: "cms-penggantian-biaya-sectoor",
    title: "Sistem Serah Terima Uang",
    client: "PT Sectoor Indonesia",
    categories: ["Informasi Sistem"],
    industry: "Logistik & Layanan Serah Terima Uang Tunai",
    year: "2025",
    services: ["ui-ux-design", "web-app-development"],
    summary:
      "Sistem berbasis web untuk mengelola serah terima uang dari outlet nasabah, lengkap dengan rincian pecahan, data petugas, dan hak akses.",
    challenge:
      "Tim internal Sectoor perlu memantau serah terima uang dari banyak outlet nasabah korporat yang ditangani kurir di lapangan. Setiap serah terima memuat rincian pecahan rupiah, lokasi, jadwal, dan petugas yang bertugas, sehingga pencatatannya harus rapi dan mudah ditelusuri. Administrator dan tim finance juga membutuhkan satu tempat untuk mengelola data nasabah beserta rekening tujuannya, daftar lokasi serah terima, serta akun pengguna dengan peran yang berbeda.",
    approach:
      "Kami merancang sistem serah terima uang sebagai panel admin web dengan sidebar berkelompok: Overview, Master Data, Pengguna, Transaksi, dan Riwayat. Breadcrumb di bagian atas dan tabel berpaginasi dengan pencarian menjaga navigasi tetap konsisten di setiap modul. Status serah terima ditandai badge berwarna agar progres bisa dipindai cepat. Palet putih–krem dengan aksen emas untuk tombol utama dan hitam untuk kontras grafik menjaga tampilan tetap tenang untuk pemakaian harian.",
    solution:
      "Melalui panel ini, administrator dan finance dapat mengelola data nasabah, rekening tujuan, dan lokasi serah terima beserta PIC-nya, lengkap dengan jam berangkat dan jam tiba petugas. Setiap transaksi serah terima tercatat dengan rincian penerimaan per pecahan rupiah dan total yang terhitung otomatis, status yang mudah dilacak, serta informasi petugas. Dasbor menampilkan grafik bulanan jumlah nasabah dan lokasi beserta aktivitas serah terima terbaru, sementara modul pengguna mengatur akses untuk peran Administrator, Finance, dan Kurir.",
    features: [
      "Rincian Penerimaan per Pecahan — mencatat jumlah lembar per nominal rupiah dengan total penerimaan terhitung otomatis.",
      "Manajemen Nasabah & Lokasi — data perusahaan nasabah, rekening tujuan, dan daftar lokasi serah terima beserta PIC.",
      "Penjadwalan Lokasi — formulir lokasi dengan jam berangkat dan jam tiba petugas.",
      "Pelacakan Status Serah Terima — daftar transaksi dengan badge status dan halaman detail berisi informasi petugas.",
      "Akses Berbasis Peran — pengelolaan pengguna dengan peran Administrator, Finance, dan Kurir.",
      "Dasbor Ringkasan — grafik bulanan jumlah nasabah dan lokasi serta aktivitas serah terima terbaru.",
    ],
    deliverables: ["UI/UX Design", "Dashboard Admin"],
    results: [
      { label: "Lingkup", value: "UI/UX + Web App" },
      { label: "Fitur utama", value: "6 fitur" },
      { label: "Peran pengguna", value: "3 peran" },
    ],
    stack: [],
    cover: cover("sectoor-reimbursement-cms"),
  },
  {
    slug: "e-commerce-neo-group",
    title: "E-Commerce",
    client: "Neo Group",
    categories: ["E-Commerce"],
    industry: "Kesehatan & Gaya Hidup",
    year: "2025",
    services: ["ui-ux-design", "web-app-development"],
    summary:
      "Toko online produk kesehatan dan gaya hidup Neo yang sekaligus menjadi pintu masuk program membership bagi pembeli.",
    challenge:
      "Neo menjual beberapa lini produk sekaligus, mulai dari suplemen herbal, perawatan kulit, hingga pakaian olahraga. Pembeli perlu menemukan produk yang sesuai dengan cepat, memilih varian, menyelesaikan pembelian, dan melacak pesanannya tanpa kebingungan. Di saat yang sama, brand ini memiliki program membership yang perlu dikenalkan kepada pembeli langsung dari pengalaman belanja, bukan lewat kanal terpisah.",
    approach:
      "Kami menyusun katalog berdasarkan lini produk brand (Herbal, Skin, Market, Essential) agar pembeli bisa langsung menyaring sesuai kebutuhan. Navigasi utama memuat Membership dan Track My Order sehingga keduanya selalu terjangkau. Announcement bar hitam di bagian atas menjadi kanal promosi dan ajakan bergabung membership. Secara visual, kami memilih gaya monokrom hitam–putih yang premium dengan fotografi produk dan model berukuran besar serta kartu bersudut membulat.",
    solution:
      "Pembeli dapat menjelajahi katalog per lini produk, membuka detail produk, dan memilih varian seperti warna atau ukuran sebelum memasukkannya ke keranjang. Ringkasan checkout menampilkan rincian biaya beserta potongan harga. Pesanan bisa dilacak langsung dari menu utama, dan ringkasan belanja tersedia di halaman akun. Ajakan membership hadir di sepanjang pengalaman belanja, sementara pemilih bahasa di header memudahkan pengguna mengatur bahasa tampilan.",
    features: [
      "Katalog Multi-Lini — produk dikelompokkan per lini brand: Herbal, Skin, Market, dan Essential.",
      "Varian Produk — pemilihan varian seperti warna dan ukuran di halaman detail.",
      "Ajakan Membership — announcement bar dan tombol Join Membership di sepanjang pengalaman belanja.",
      "Lacak Pesanan — menu Track My Order langsung di navigasi utama.",
      "Checkout dengan Potongan — ringkasan biaya lengkap dengan baris diskon.",
      "Pemilih Bahasa — pengaturan bahasa tampilan di header.",
    ],
    deliverables: ["UI/UX Design", "Aplikasi Web E-Commerce"],
    results: [
      { label: "Lingkup", value: "UI/UX + Web App" },
      { label: "Fitur utama", value: "6 fitur" },
      { label: "Lini produk", value: "4 lini" },
    ],
    stack: [],
    cover: cover("neo-group-ecommerce"),
  },
  {
    slug: "cms-neo-group",
    title: "CMS",
    client: "Neo Group",
    categories: ["Informasi Sistem"],
    industry: "Kesehatan & Gaya Hidup",
    year: "2025",
    services: ["ui-ux-design", "web-app-development"],
    summary:
      "Back-office untuk mengelola produk, pesanan, jaringan dealer, program pemasaran, dan konten e-commerce Neo Group dalam satu panel.",
    challenge:
      "Operasional e-commerce Neo Group tidak hanya mencakup produk dan pesanan, tetapi juga jaringan dealer dan sub-dealer dengan jenjang yang berbeda. Tim admin perlu memantau transaksi, memproses pesanan dengan status pembayaran dan pengiriman yang beragam, mengelola katalog, serta memutuskan promosi jenjang anggota. Program pemasaran seperti voucher, misi, dan membership juga perlu dikelola dari tempat yang sama, dengan akses yang dibedakan antara Admin dan Super Admin.",
    approach:
      "Kami merancang CMS dengan bahasa visual monokrom yang konsisten dengan storefront Neo. Sidebar dikelompokkan per area kerja: Overview, Orders, Product, Team, Marketing, Customer, dan Settings, didukung breadcrumb dan tabel berpaginasi. Aksi penting dibedakan dengan warna, yaitu Promote hitam dan Reject merah, agar keputusan tidak tertukar. Tindakan yang menunggu persetujuan ditampilkan sebagai banner hitam di dasbor sehingga langsung terlihat saat admin masuk.",
    solution:
      "Dari satu panel, admin dapat memantau saldo, jumlah transaksi, grafik bulanan, transaksi terbaru, dan peringkat dealer. Pesanan dikelola lewat daftar berstatus dengan halaman detail, sementara produk ditambahkan lengkap dengan foto, brand, kategori, deskripsi, harga, dan status aktif. Admin juga dapat menyetujui atau menolak promosi sub-dealer ke dealer berdasarkan tier, mengelola voucher, misi, membership, testimoni, dan banner kampanye, serta membuat akun admin baru.",
    features: [
      "Dasbor Kinerja — saldo, jumlah transaksi, grafik bulanan, transaksi terbaru, dan peringkat dealer.",
      "Manajemen Pesanan — daftar pesanan dengan status pembayaran dan pengiriman serta halaman detail.",
      "Manajemen Produk — katalog grid, tambah produk dengan foto, brand, kategori, dan aktivasi produk.",
      "Promosi Jenjang Dealer — persetujuan Promote atau Reject sub-dealer ke dealer berdasarkan tier.",
      "Marketing & Konten — voucher diskon, misi, membership, testimoni, dan banner kampanye.",
      "Akses Berbasis Peran — akun Admin dan Super Admin.",
    ],
    deliverables: ["UI/UX Design", "Dashboard Admin"],
    results: [
      { label: "Lingkup", value: "UI/UX + Web App" },
      { label: "Fitur utama", value: "6 fitur" },
      { label: "Grup menu", value: "7 grup" },
    ],
    stack: [],
    cover: cover("neo-group-cms"),
  },
  {
    slug: "multi-level-marketing-neo-group",
    title: "Multi Level Marketing",
    client: "Neo Group",
    categories: ["Aplikasi Situs Web"],
    industry: "Penjualan Jaringan Produk Kesehatan",
    year: "2025",
    services: ["ui-ux-design", "web-app-development"],
    summary:
      "Aplikasi untuk dealer Neo Group memantau komisi, penjualan, kinerja tim, dan misi, serta membagikan tautan referral.",
    challenge:
      "Dealer Neo Group menjalankan penjualan melalui jaringan dan memperoleh komisi dari setiap transaksi. Mereka perlu mengetahui total komisi, penjualan, dan pengunjung dalam periode tertentu, melihat rincian komisi per transaksi, serta memantau kinerja anggota timnya. Dealer juga membutuhkan cara praktis untuk membagikan tautan referral dan mengikuti target misi penjualan, semuanya dari ponsel yang mereka bawa setiap hari.",
    approach:
      "Kami merancang aplikasi dengan pendekatan mobile-first: header hitam, kartu putih membulat, dan angka komisi yang ditonjolkan besar agar mudah dibaca sekilas. Segmented control periode (Today, Yesterday, 7 Days, This Month, Custom) dipakai berulang di beberapa layar sehingga pola filternya cepat dikenali. Aksen hijau menandai nilai positif dan progres yang sudah selesai. Tautan referral ditempatkan di beranda lengkap dengan tombol salin dan QR.",
    solution:
      "Setelah login, dealer langsung melihat total komisi, penjualan, deals, pengunjung, dan grafik performa sesuai periode yang dipilih. Tautan referral bisa disalin atau ditampilkan sebagai kode QR untuk dibagikan. Riwayat komisi merinci setiap transaksi beserta produk, jumlah, dan persentase komisinya. Halaman tim menampilkan total komisi dan grafik performa anggota tim, halaman misi memperlihatkan target bulanan dengan progress bar, dan profil memuat data diri serta ID dealer.",
    features: [
      "Dasbor Komisi — total komisi, penjualan, deals, dan pengunjung dengan filter periode.",
      "Tautan & QR Referral — salin tautan atau tampilkan QR untuk dibagikan.",
      "Riwayat Komisi — rincian komisi per transaksi beserta produk dan persentase komisi.",
      "Kinerja Tim — total komisi dan grafik performa anggota tim.",
      "Misi Penjualan — target bulanan dengan progress bar.",
      "Profil Dealer — data diri dan ID dealer.",
    ],
    deliverables: ["UI/UX Design", "Aplikasi Web Dealer (tampilan seluler)"],
    results: [
      { label: "Lingkup", value: "UI/UX + Web App" },
      { label: "Fitur utama", value: "6 fitur" },
      { label: "Platform", value: "Web mobile-first" },
    ],
    stack: [],
    cover: cover("neo-group-mlm"),
  },
  {
    slug: "dashboard-dinas-pmstp-sumedang",
    title: "Dashboard Dinas PMSTP",
    client: "Kabupaten Sumedang",
    categories: ["Informasi Sistem"],
    industry: "Pemerintahan Daerah — Penanaman Modal & Perizinan",
    year: "2025",
    services: ["ui-ux-design", "web-app-development"],
    summary:
      "Dasbor data untuk memantau capaian NIB, realisasi investasi per sektor, dan perizinan di Kabupaten Sumedang terhadap target.",
    challenge:
      "Dinas PMSTP Kabupaten Sumedang memantau beberapa indikator sekaligus: penerbitan Nomor Induk Berusaha (NIB), realisasi investasi, dan berbagai jenis perizinan. Data tersebut perlu dibandingkan dengan target, dilihat sebarannya per kecamatan dan desa, serta dipilah per sektor dan periode. Agar mudah dipakai dalam laporan dan rapat, data juga harus bisa diekspor dalam format yang umum digunakan.",
    approach:
      "Kami membagi dasbor ke dalam tab per topik: NIB, Investasi, Perizinan Mandiri, dan Persetujuan Bangun Gedung, sehingga setiap indikator punya ruangnya sendiri. Setiap tab dibuka dengan hero banner navy yang membawa tagar kampanye daerah. Kartu KPI berwarna pastel dengan ikon membedakan target, capaian, dan persentase. Palet navy dan indigo dengan aksen oranye di atas latar lavender muda menjaga grafik tetap kontras dan mudah dibaca.",
    solution:
      "Pengguna dapat melihat target, capaian, dan persentase NIB lengkap dengan progress bar, lalu menelusuri sebarannya per kecamatan melalui grafik dan tabel, termasuk daftar 20 desa teratas. Di tab Investasi, target dan realisasi disajikan bersama grafik per sektor dan diagram sektor utama dengan tooltip nilai. Date picker menyaring data berdasarkan rentang tanggal, sementara grafik dapat diunduh sebagai PNG atau JPG maupun dicetak, dan tabel dapat diekspor ke Excel, CSV, atau clipboard.",
    features: [
      "Target vs Capaian — kartu KPI dengan persentase dan progress bar.",
      "Sebaran Wilayah — grafik dan tabel data NIB per kecamatan serta 20 desa teratas.",
      "Investasi per Sektor — grafik batang dan diagram sektor utama dengan tooltip nilai.",
      "Filter Rentang Tanggal — date picker untuk menyaring periode data.",
      "Ekspor Data — unduh grafik (PNG, JPG, cetak) dan tabel (Excel, CSV, clipboard).",
      "Navigasi Tab per Topik — NIB, Investasi, Perizinan Mandiri, dan Persetujuan Bangun Gedung.",
    ],
    deliverables: ["UI/UX Design", "Dashboard Data"],
    results: [
      { label: "Lingkup", value: "UI/UX + Web App" },
      { label: "Fitur utama", value: "6 fitur" },
      { label: "Topik dasbor", value: "4 tab" },
    ],
    stack: [],
    cover: cover("pmstp-sumedang-dashboard"),
  },
  {
    slug: "lms-diagnos",
    title: "Sistem Manajemen Pembelajaran",
    client: "Diagnos",
    categories: ["Sistem Manajemen Pembelajaran"],
    industry: "Kesehatan — Laboratorium Diagnostik",
    year: "2025",
    services: ["ui-ux-design", "web-app-development"],
    summary:
      "Platform kursus online Diagnos dengan katalog kursus, materi video, kurikulum terstruktur, dan sertifikat digital bagi peserta.",
    challenge:
      "Diagnos menghadirkan kursus seputar laboratorium yang perlu disajikan secara online. Calon peserta harus bisa menemukan kursus yang relevan, memahami isi dan susunan materinya sebelum mendaftar, lalu mengikuti pembelajaran secara bertahap. Setelah menyelesaikan kursus, peserta juga membutuhkan bukti penyelesaian yang bisa disimpan. Seluruh pengalaman ini perlu terasa sebagai bagian dari ekosistem digital Diagnos yang sudah ada.",
    approach:
      "Kami mengikuti design system Diagnos: hijau teal tua untuk header dan footer, kartu putih yang bersih, serta footer gelap dengan badge unduh aplikasi, sehingga platform ini terasa menyatu dengan situs utama. Katalog disajikan sebagai grid kartu bergambar dengan filter kategori. Halaman detail kursus memakai layout dua kolom: konten pembelajaran di sisi utama dan panel informasi serta pendaftaran di sisi samping. Kurikulum disusun sebagai accordion agar daftar materi tetap ringkas.",
    solution:
      "Peserta dapat menelusuri katalog kursus berdasarkan kategori, membuka halaman detail berisi video, deskripsi kursus, dan informasi pendaftaran, lalu melihat daftar topik yang akan dipelajari lengkap dengan durasi dan status akses tiap materi. Setelah kursus selesai, peserta dapat melihat pratinjau sertifikat digital dan mengunduhnya. Header, footer, dan tautan unduh aplikasi yang seragam menjaga pengalaman tetap konsisten dengan situs Diagnos lainnya.",
    features: [
      "Katalog Kursus — grid kursus dengan filter kategori.",
      "Video Pembelajaran — pemutar video di halaman detail kursus.",
      "Kurikulum Terstruktur — daftar topik dengan durasi dan status akses per materi.",
      "Sertifikat Digital — pratinjau sertifikat dan opsi unduh.",
    ],
    deliverables: ["UI/UX Design", "Aplikasi Web Pembelajaran (LMS)"],
    results: [
      { label: "Lingkup", value: "UI/UX + Web App" },
      { label: "Fitur utama", value: "4 fitur" },
      { label: "Kredensial", value: "Sertifikat digital" },
    ],
    stack: [],
    cover: "/images/works/works-lms-diagnos-cover-1200x780.webp",
  },
  {
    slug: "e-commerce-diagnos",
    title: "E-Commerce",
    client: "Diagnos",
    categories: ["E-Commerce"],
    industry: "Kesehatan — Laboratorium Diagnostik",
    year: "2025",
    services: ["ui-ux-design", "web-app-development"],
    summary:
      "Katalog online produk dan paket layanan diagnostik Diagnos, lengkap dengan harga promo, pencarian, dan detail layanan.",
    challenge:
      "Diagnos memiliki beragam produk dan paket pemeriksaan laboratorium yang perlu dipahami pelanggan umum sebelum memilih. Pelanggan membutuhkan cara mudah untuk mencari layanan, membandingkan harga termasuk promo yang sedang berlaku, dan membaca rincian apa saja yang didapat dari setiap paket. Mereka juga perlu jalur cepat untuk bertanya langsung kepada tim Diagnos bila masih ragu.",
    approach:
      "Kami memakai palet hijau teal Diagnos di atas latar putih dan hijau pucat, dipadukan fotografi tenaga medis dan pasien yang hangat. Navigasi berbentuk bar membulat dengan dropdown, sementara top bar menempatkan WhatsApp dan call center agar kontak selalu terjangkau. Kartu produk disusun dengan hierarki sederhana, yaitu gambar, nama, harga, dan tombol aksi, sehingga pelanggan bisa memindai banyak pilihan dengan cepat.",
    solution:
      "Pelanggan dapat menelusuri produk dan paket pemeriksaan dalam grid kartu, mencari layanan lewat kolom pencarian di header maupun di daftar produk, dan langsung melihat harga normal yang dicoret di samping harga promo. Halaman detail menyajikan galeri foto, deskripsi lengkap, daftar fitur layanan, harga, serta rekomendasi produk lain. Bila membutuhkan bantuan, pelanggan dapat menghubungi Diagnos melalui WhatsApp atau call center dari top bar.",
    features: [
      "Katalog Layanan Diagnostik — produk dan paket pemeriksaan dalam grid kartu.",
      "Harga Promo — tampilan harga coret dan harga diskon.",
      "Pencarian Produk — kolom pencarian di header dan di daftar produk.",
      "Detail Produk Lengkap — galeri foto, deskripsi, daftar fitur layanan, dan rekomendasi produk lain.",
      "Kontak Cepat — WhatsApp dan call center di top bar.",
    ],
    deliverables: ["UI/UX Design", "Aplikasi Web E-Commerce"],
    results: [
      { label: "Lingkup", value: "UI/UX + Web App" },
      { label: "Fitur utama", value: "5 fitur" },
      { label: "Kanal kontak", value: "WhatsApp & telepon" },
    ],
    stack: [],
    cover: "/images/works/works-e-commerce-diagnos-cover-1200x780.webp",
  },
  {
    slug: "laboratorium-klinis-diagnos",
    title: "Laboratorium Klinis",
    client: "Diagnos",
    categories: ["Profil Perusahaan"],
    industry: "Kesehatan — Laboratorium Klinik & Diagnostik",
    year: "2025",
    services: ["ui-ux-design", "website-development"],
    summary:
      "Website profil Laboratorium Diagnos yang memperkenalkan layanan laboratorium, promo, kredibilitas, lokasi cabang, dan informasi investor.",
    challenge:
      "Laboratorium Diagnos melayani beberapa kelompok pengunjung sekaligus. Masyarakat umum ingin mengenal jenis layanan laboratorium, promo pemeriksaan, dan lokasi cabang terdekat. Calon pasien juga perlu yakin terhadap kredibilitas laboratorium sebelum datang, sementara investor mencari informasi saham dan komposisi kepemilikan. Semua kebutuhan ini harus terjawab dalam satu website tanpa membuat pengunjung tersesat.",
    approach:
      "Kami menerapkan design system Diagnos dengan hijau teal sebagai warna brand, foto tenaga medis berbingkai setengah lingkaran, dan kartu putih membulat. Beranda disusun bertahap: layanan diagnostik dalam carousel, promo dan event terbaru, promosi aplikasi pendamping, sambutan direksi, lalu akreditasi dan penghargaan. Informasi saham dan direktori lokasi ditempatkan sebagai bagian tersendiri. Tombol WhatsApp yang mengambang menjadi ajakan utama untuk menghubungi Diagnos.",
    solution:
      "Pengunjung dapat menjelajahi jenis layanan laboratorium melalui carousel dengan tautan ke detail, melihat promo paket pemeriksaan terbaru, dan mengenal DNAandMe, aplikasi pendamping Diagnos yang juga dikerjakan HM Lab Studio. Kredibilitas ditampilkan lewat sambutan direksi serta deretan sertifikat akreditasi dan penghargaan. Investor dapat melihat grafik harga saham dan komposisi kepemilikan, sementara daftar cabang berpaginasi membantu pengunjung menemukan lokasi. Kapan pun dibutuhkan, tombol WhatsApp mengambang memudahkan pengunjung menghubungi tim Diagnos.",
    features: [
      "Katalog Layanan Laboratorium — carousel jenis laboratorium dengan tautan ke detail.",
      "Promo & Event — banner promo paket pemeriksaan di beranda.",
      "Informasi Investor — grafik harga saham dan komposisi kepemilikan.",
      "Kredibilitas — akreditasi, penghargaan, dan sambutan direksi.",
      "Direktori Lokasi — daftar cabang berpaginasi.",
      "Kontak Instan — tombol WhatsApp mengambang.",
    ],
    deliverables: ["UI/UX Design", "Website Profil Perusahaan", "Aplikasi DNAandMe"],
    results: [
      { label: "Lingkup", value: "UI/UX + Website" },
      { label: "Fitur utama", value: "6 fitur" },
      { label: "Cakupan", value: "Website + aplikasi" },
    ],
    stack: [],
    cover: "/images/works/works-laboratorium-klinis-diagnos-cover-1200x780.webp",
  },
  // Scope HM Lab: UI/UX design (dikonfirmasi pemilik).
  {
    slug: "aplikasi-pelanggan-tantri",
    title: "Aplikasi Pelanggan",
    client: "Tantri",
    categories: ["Aplikasi Seluler"],
    industry: "F&B (Restoran & Kafe)",
    year: "2023",
    services: ["ui-ux-design"],
    summary:
      "Aplikasi seluler bagi pelanggan merchant Tantri untuk menemukan restoran dan kafe, melihat menu, memesan, dan mengumpulkan poin loyalitas.",
    challenge:
      "Pelanggan restoran dan kafe yang memakai Tantri membutuhkan satu aplikasi untuk menemukan merchant, melihat menu beserta ketersediaannya, dan memantau pesanan yang sedang berjalan. Merchant juga menjalankan program loyalitas berbasis poin, sehingga pelanggan perlu cara cepat untuk mengumpulkan poin saat bertransaksi di kasir, mengetahui saldo dan masa berlakunya, lalu menukarkannya dengan reward.",
    approach:
      "Kami menempatkan QR membership sebagai aksi utama: tombol QR mengambang di tengah bottom navigation, di antara Home, Search, Order, dan Profile. Dengan begitu, pelanggan bisa menunjukkan QR ke kasir hanya dengan satu ketukan. Merah khas Tantri mendominasi header dengan pola ilustrasi makanan, sementara kartu putih membulat dan fotografi makanan menjadi fokus di setiap layar. Pencarian dirancang lintas merchant agar pelanggan tidak perlu membuka outlet satu per satu.",
    solution:
      "Pelanggan dapat menjelajahi merchant F&B di Food Bazar lengkap dengan rating dan lokasi, membuka detail merchant beserta jam operasionalnya, dan mencari menu lintas merchant dengan informasi stok, jam tersedia, harga, serta kalori. Saat bertransaksi, pelanggan menunjukkan QR membership ke kasir untuk mengumpulkan Mercoin, memantau saldo dan masa berlakunya per merchant, lalu menukarkannya dengan reward. Merchant dan menu favorit dapat disimpan, dan pesanan yang berjalan terlihat di tab Ongoing.",
    features: [
      "Food Bazar — jelajah merchant F&B pengguna Tantri dengan rating dan lokasi.",
      "QR Membership — tunjukkan QR ke kasir untuk mengumpulkan Mercoin.",
      "Mercoin & Reward — saldo poin per merchant dengan masa berlaku dan penukaran reward.",
      "Pencarian Menu — temukan menu lintas merchant dengan stok, jam tersedia, harga, dan kalori.",
      "Favorit — simpan merchant dan menu favorit.",
      "Pelacakan Pesanan — daftar pesanan yang sedang berjalan.",
    ],
    deliverables: ["UI/UX Design Aplikasi Seluler Pelanggan"],
    results: [
      { label: "Lingkup", value: "UI/UX Design" },
      { label: "Fitur utama", value: "6 fitur" },
      { label: "Platform", value: "Aplikasi seluler" },
    ],
    stack: [],
    cover: "/images/works/works-aplikasi-pelanggan-tantri-cover-1200x780.webp",
  },
  // Scope HM Lab: UI/UX design (dikonfirmasi pemilik).
  {
    slug: "menu-qr-pemesanan-online-tantri",
    title: "Menu QR & Pemesanan Online",
    client: "Tantri",
    categories: ["Aplikasi Situs Web"],
    industry: "F&B (Restoran & Kafe)",
    year: "2023",
    services: ["ui-ux-design"],
    summary:
      "Web pemesanan yang dibuka lewat scan QR untuk melihat menu outlet, memesan makan di tempat atau diantar, dan memantau status pesanan.",
    challenge:
      "Pelanggan restoran dan kafe ingin melihat menu dan memesan langsung dari ponsel, baik saat duduk di meja maupun ketika memesan untuk diantar. Mereka perlu menemukan menu dengan cepat di antara banyak pilihan, mengatur jumlah pesanan, memastikan detail seperti nomor meja atau alamat pengantaran, lalu mengetahui status pesanannya. Setelah selesai, pelanggan juga membutuhkan cara mudah untuk membagi tagihan dan memberi ulasan.",
    approach:
      "Kami merancang alur mobile-first karena halaman ini dibuka dari ponsel setelah pelanggan memindai QR. Alurnya dibuat ringkas: menu, konfirmasi, lalu status pesanan. Pencarian dan chip kategori membantu pelanggan menyaring menu, dengan tampilan grid atau daftar yang bisa diganti. Merah khas Tantri dipakai untuk tombol utama dan kategori aktif di atas latar putih bersih, sehingga aksi berikutnya selalu jelas.",
    solution:
      "Pelanggan dapat membuka halaman outlet untuk melihat jam buka, membuat reservasi, dan membaca ulasan, lalu mencari menu berdasarkan kategori dan menambahkan jumlah pesanan. Di layar konfirmasi, pelanggan memilih makan di tempat dengan nomor meja atau pengantaran ke alamat tersimpan. Informasi order menampilkan status pembayaran dan detail pesanan, dilengkapi tombol untuk menghubungi penjual dan membagi tagihan. Pelanggan juga dapat memberi rating dan mengirim catatan laporan pengantaran.",
    features: [
      "Menu Digital via QR — seluruh menu outlet dengan kategori dan pencarian.",
      "Pesan dari Meja atau Delivery — makan di tempat dengan nomor meja atau pengantaran ke alamat tersimpan.",
      "Split Bill — membagi tagihan langsung dari halaman informasi order.",
      "Reservasi — tombol reservasi di halaman outlet.",
      "Ulasan & Laporan — rating pengalaman dan formulir laporan pengantaran.",
      "Status Pesanan — informasi order lengkap dan tombol hubungi penjual.",
    ],
    deliverables: ["UI/UX Design Web Pemesanan (mobile-first)"],
    results: [
      { label: "Lingkup", value: "UI/UX Design" },
      { label: "Fitur utama", value: "6 fitur" },
      { label: "Platform", value: "Web mobile-first" },
    ],
    stack: [],
    cover: "/images/works/works-menu-qr-pemesanan-online-tantri-cover-1200x780.webp",
  },
  // Scope HM Lab: UI/UX design (dikonfirmasi pemilik).
  {
    slug: "kasir-tantri",
    title: "Tempat Penjualan (Kasir)",
    client: "Tantri",
    categories: ["Aplikasi Seluler", "Aplikasi Situs Web"],
    industry: "F&B (Restoran, Kafe & Bisnis Kuliner)",
    year: "2023",
    services: ["ui-ux-design"],
    summary:
      "Desain UI/UX sistem kasir Tantri untuk bisnis F&B, mencakup alur kasir, pesanan, pembayaran, dan pengelolaan outlet.",
    challenge:
      "Kasir di restoran, kafe, dan coffee shop menangani banyak hal dalam satu shift: mencatat pesanan dari kasir maupun dari meja, menerima pembayaran dengan berbagai metode, membagi tagihan, dan mengatur meja. Pemilik dan manajer juga perlu memantau penjualan, stok, dan jadwal karyawan, sering kali di lebih dari satu outlet. Tantri membutuhkan antarmuka kasir yang tetap mudah dipakai di tengah kesibukan outlet dan konsisten di ponsel, tablet, maupun komputer.",
    approach:
      "Lingkup kami adalah desain UI/UX. Kami memetakan alur kerja outlet ke dalam modul yang jelas: Point of Sales, pengelolaan pesanan, back office, inventori, meja, dan shift, dengan pembedaan peran untuk kasir, manajer, dan owner. Alur kasir, pesanan, dan pembayaran dirancang agar ringkas, termasuk open bill, split bill, dan split payment. Tindakan sensitif seperti pembatalan menu atau perubahan metode pembayaran ditempatkan di balik langkah otorisasi PIN, dan antarmuka mengikuti identitas merah Tantri.",
    solution:
      "Hasil desain kami memandu kasir mencatat transaksi dan menerima pesanan dari QR Menu yang diteruskan ke dapur. Alur pembayaran memungkinkan tagihan dibiarkan terbuka, dibagi per item atau per orang, dan dibayar dengan beberapa metode sekaligus. Layar untuk pemilik dan manajer menyajikan laporan penjualan dan keuangan, pengelolaan stok dan pemasok antar outlet, serta jadwal shift dan absensi karyawan.",
    features: [
      "POS Multi-perangkat — transaksi tersimpan terpusat, diakses lewat aplikasi dan browser di ponsel, tablet, dan komputer.",
      "Terintegrasi QR Menu — pesanan pelanggan dari meja langsung masuk ke kasir dan dapur.",
      "Open Bill, Split Bill & Split Payment — tagihan berjalan, pembagian tagihan, dan pembayaran dengan beberapa metode.",
      "Laporan Penjualan & Keuangan — ringkasan transaksi, pengeluaran, dan metode pembayaran.",
      "Inventori & Multi-outlet — stok, pemasok, stok opname, dan distribusi antar outlet.",
      "Shift & Otorisasi PIN — jadwal shift, absensi, dan otorisasi PIN untuk tindakan sensitif.",
    ],
    deliverables: ["UI/UX Design"],
    results: [
      { label: "Lingkup", value: "UI/UX Design" },
      { label: "Fitur utama", value: "6 fitur" },
      { label: "Peran pengguna", value: "3 peran" },
    ],
    stack: [],
    // Ilustrasi cover dibuat HM Lab dengan referensi visual tantri.id (bukan tangkapan layar produk).
    cover: cover("kasir-tantri"),
  },
];
