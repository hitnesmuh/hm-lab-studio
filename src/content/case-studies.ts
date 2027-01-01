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
    slug: "undangan-pernikahan-digital",
    title: "Undangan Pernikahan Digital",
    client: "Klien Pribadi",
    categories: ["Aplikasi Situs Web"],
    industry: "Pernikahan & Acara",
    year: "2026",
    services: ["ui-ux-design", "web-app-development"],
    summary:
      "Website undangan pernikahan bertema taman malam dengan tautan pribadi untuk setiap tamu, RSVP per acara, kartu masuk QR, dan halaman keluarga untuk mengirim undangan lewat WhatsApp.",
    challenge:
      "Undangan cetak mahal dan sulit dilacak: keluarga tidak tahu siapa yang sudah menerima, siapa yang akan hadir, dan berapa orang yang datang ke akad atau resepsi. Undangan digital biasa juga terasa seragam dan tidak menyapa tamu dengan namanya.",
    approach:
      "Kami merancang undangan sebagai pengalaman membuka amplop: tamu melihat namanya di amplop bersegel, menekan Buka undangan, lalu musik mulai dan ruangan demi ruangan terbuka. Setiap tamu punya alamat pribadi yang dibuat dari daftar tamu di Excel, lengkap dengan acara yang boleh dihadiri dan kuota orangnya. Data tamu, RSVP, dan ucapan disimpan di basis data yang hanya bisa dibuka oleh server undangan.",
    solution:
      "Tamu dapat melihat detail akad dan resepsi, menyimpan jadwal ke kalender, membuka peta, mengonfirmasi kehadiran sesuai kuota, menulis ucapan, dan menerima kartu masuk QR. Keluarga memakai halaman khusus untuk melihat status setiap undangan dan mengirimnya lewat WhatsApp dengan pesan yang sudah disiapkan, lalu merekap jawaban RSVP kembali ke Excel.",
    features: [
      "Tautan Pribadi per Tamu — amplop menyapa nama tamu, dengan acara dan kuota orang yang sesuai undangannya.",
      "RSVP & Kartu Masuk QR — konfirmasi kehadiran per acara sesuai kuota, lalu kartu QR untuk ditunjukkan di lokasi.",
      "Jadwal, Peta & Kalender — hitung mundur, kalender acara, tautan peta, dan berkas kalender untuk disimpan tamu.",
      "Buku Ucapan & Hadiah Digital — ucapan dari tamu dan nomor rekening yang mudah disalin.",
      "Halaman Keluarga — status undangan per tamu dan tombol WhatsApp dengan pesan siap kirim, dengan akses terpisah per pihak keluarga.",
      "Impor & Rekap Excel — daftar tamu dimasukkan dari Excel dan jawaban RSVP direkap kembali ke Excel.",
    ],
    deliverables: ["UI/UX Design", "Website Undangan", "Halaman Keluarga", "Database & Skrip Daftar Tamu", "Pengujian Otomatis"],
    results: [
      { label: "Lingkup", value: "UI/UX + Web + Database" },
      { label: "Fitur utama", value: "6 fitur" },
      { label: "Tamu", value: "Tautan pribadi" },
    ],
    stack: ["Next.js", "React", "TypeScript", "Supabase", "Playwright", "Vercel"],
    cover: cover("undangan-pernikahan-digital"),
  },
  {
    slug: "piggy-money-manager",
    title: "Piggy Money Manager",
    client: "HITS Digital Studio (produk internal)",
    categories: ["Aplikasi Seluler"],
    industry: "Keuangan Pribadi",
    year: "2026",
    services: ["ui-ux-design", "mobile-development"],
    summary:
      "Aplikasi pencatat keuangan dan anggaran pribadi yang tetap jalan tanpa internet, bisa membaca screenshot notifikasi bank, dan menjaga data pengguna tetap di ponselnya.",
    challenge:
      "Mencatat pengeluaran harian itu membosankan, jadi banyak orang berhenti setelah beberapa hari. Data keuangan juga sangat pribadi: pengguna ingin tahu ke mana uangnya pergi tanpa harus menyerahkan semua datanya ke server, dan aplikasinya harus tetap bisa dipakai saat sinyal hilang.",
    approach:
      "Kami membangun Piggy sebagai aplikasi offline-first: semua transaksi disimpan dulu di database lokal ponsel, lalu disinkronkan ke server saat online dengan kunci idempotensi agar tidak ada transaksi ganda. Nominal uang disimpan sebagai bilangan bulat dalam satuan sen, tidak pernah sebagai angka desimal mentah, sehingga saldo selalu tepat. Untuk mempercepat pencatatan, teks pada screenshot notifikasi bank, e-wallet, dan struk dibaca langsung di perangkat.",
    solution:
      "Pengguna dapat mengelola banyak dompet, mencatat pemasukan dan pengeluaran, menyusun anggaran per kategori, dan memantau target tabungan serta utang-piutang. Screenshot transaksi masuk ke kotak Perlu Ditinjau sebagai draf yang tinggal dikonfirmasi. Copilot menyusun insight keuangan dari data lokal tanpa mengirim apa pun keluar ponsel, dan mode privasi menyamarkan semua nominal di layar.",
    features: [
      "Multi-Dompet & Transaksi — saldo per dompet, pemasukan, pengeluaran, dan transaksi berulang.",
      "Baca Screenshot Transaksi — OCR di perangkat untuk notifikasi bank, e-wallet, dan struk, lalu ditinjau di kotak Perlu Ditinjau.",
      "Anggaran, Target & Utang — anggaran per kategori, target tabungan, serta pencatatan utang-piutang per kontak.",
      "Copilot Insight — insight keuangan berbasis aturan yang dihitung di ponsel, tanpa koneksi jaringan.",
      "Laporan & Ekspor PDF — ringkasan arus kas dan laporan yang bisa dibagikan.",
      "Offline-First & Privasi — sinkronisasi saat online, kunci biometrik, penyimpanan token aman, dan mode sembunyikan saldo.",
    ],
    deliverables: ["UI/UX Design", "Aplikasi Seluler (Android & iOS)", "REST API & Database", "CI/CD & Pengujian Otomatis"],
    results: [
      { label: "Lingkup", value: "UI/UX + Mobile + API" },
      { label: "Fitur utama", value: "6 fitur" },
      { label: "Mode", value: "Offline-first" },
    ],
    stack: ["Flutter", "Drift (SQLite)", "Google ML Kit", "NestJS", "Prisma", "PostgreSQL", "Codemagic"],
    cover: cover("piggy-money-manager"),
  },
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
      "Pengunjung dapat menjelajahi jenis layanan laboratorium melalui carousel dengan tautan ke detail, melihat promo paket pemeriksaan terbaru, dan mengenal DNAandMe, aplikasi pendamping Diagnos yang juga dikerjakan HITS Digital Studio. Kredibilitas ditampilkan lewat sambutan direksi serta deretan sertifikat akreditasi dan penghargaan. Investor dapat melihat grafik harga saham dan komposisi kepemilikan, sementara daftar cabang berpaginasi membantu pengunjung menemukan lokasi. Kapan pun dibutuhkan, tombol WhatsApp mengambang memudahkan pengunjung menghubungi tim Diagnos.",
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
  // Scope HITS: UI/UX design (dikonfirmasi pemilik).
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
  // Scope HITS: UI/UX design (dikonfirmasi pemilik).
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
  // Scope HITS: UI/UX design (dikonfirmasi pemilik).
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
    // Ilustrasi cover dibuat HITS dengan referensi visual tantri.id (bukan tangkapan layar produk).
    cover: cover("kasir-tantri"),
  },
  // ---- Proyek dari halaman Projects Figma (ditambahkan 2026-12-06). ----
  // Isi ditulis HM-UIUX + HM-Copy hanya dari yang terlihat di cover (2026-12-06). Tahun belum
  // diketahui; proyek tanpa cover ditulis umum tanpa daftar fitur. Lingkup mengikuti `services`.
  {
    slug: "profil-satu-seller",
    title: "Profil Perusahaan",
    client: "Jadiseller",
    categories: ["Profil Perusahaan"],
    industry: "Bisnis Online — Reseller & Dropship",
    year: "2023",
    services: ["ui-ux-design", "website-development"],
    summary:
      "Website profil program reseller dan dropship yang mengajak calon mitra bergabung, menampilkan katalog produk, kelas reseller, dan artikel bisnis.",
    challenge:
      "Jadiseller mengajak masyarakat memulai bisnis online sebagai reseller atau dropshipper tanpa harus menyetok barang sendiri. Calon mitra perlu memahami cara kerja program, manfaat yang didapat, dan produk yang bisa dijual sebelum memutuskan mendaftar. Website juga harus menjadi tempat promo, event, dan materi edukasi bisnis agar calon mitra tetap terhubung.",
    approach:
      "Website disusun sebagai jalur konversi: hero dengan ajakan Gabung Sekarang, penjelasan bagaimana program membantu bisnis mitra, lalu event dan promo terbaru. Tombol Daftar Sekarang selalu tersedia di navigasi. Tampilan memakai kombinasi hitam dan kuning keemasan dengan fotografi orang yang hangat agar terasa meyakinkan sekaligus bersahabat.",
    solution:
      "Pengunjung dapat mempelajari program melalui kartu manfaat seperti solusi sesuai kebutuhan dan konsultasi bisnis, melihat event serta promo dropship dan reseller, lalu menelusuri katalog produk lengkap dengan pencarian dan tombol Pesan Sekarang. Menu Kelas Reseller, Temukan Pendamping, dan Artikel membantu calon mitra belajar sebelum dan sesudah bergabung, dengan tombol berbagi ke media sosial di setiap artikel.",
    features: [
      "Ajakan Bergabung — hero dan tombol Daftar Sekarang di navigasi untuk mendaftar sebagai mitra.",
      "Katalog Produk — grid produk dengan pencarian dan tombol Pesan Sekarang.",
      "Event & Promo — banner promo program dropship dan reseller terbaru.",
      "Kelas Reseller & Pendamping — menu khusus untuk kelas reseller dan menemukan pendamping.",
      "Artikel Bisnis — halaman artikel dengan tombol berbagi ke media sosial.",
    ],
    deliverables: ["UI/UX Design", "Website Profil Perusahaan"],
    results: [
      { label: "Lingkup", value: "UI/UX + Website" },
      { label: "Fitur utama", value: "5 fitur" },
      { label: "Platform", value: "Web responsif" },
    ],
    stack: [],
    cover: cover("satu-seller-product"),
  },
  {
    slug: "e-commerce-kawit-fashion",
    title: "E-Commerce",
    client: "Kawit Fashion",
    categories: ["E-Commerce"],
    industry: "Fashion",
    year: "2023",
    services: ["ui-ux-design", "website-development"],
    summary: "Website toko online bagi Kawit Fashion untuk menampilkan dan menjual koleksi produknya.",
    challenge:
      "Kawit Fashion membutuhkan kanal penjualan online milik sendiri agar koleksinya bisa ditemukan dan dibeli pelanggan kapan saja.",
    approach:
      "Website e-commerce dibangun dengan fokus pada katalog produk yang mudah dijelajahi dan alur belanja yang jelas bagi pelanggan.",
    solution:
      "Kawit Fashion kini memiliki toko online yang menjadi etalase koleksi dan jalur pembelian langsung bagi pelanggan. Pengelolaan isi tokonya didukung CMS terpisah.",
    deliverables: ["UI/UX Design", "Website E-Commerce"],
    results: [
      { label: "Lingkup", value: "UI/UX + Website" },
      { label: "Kategori", value: "E-Commerce" },
      { label: "Platform", value: "Web" },
    ],
    stack: [],
    // Cover belum ada di Figma.
  },
  {
    slug: "cms-kawit-fashion",
    title: "CMS E-Commerce",
    client: "Kawit Fashion",
    categories: ["Informasi Sistem"],
    industry: "Fashion",
    year: "2023",
    services: ["ui-ux-design", "web-app-development"],
    summary: "Sistem pengelolaan konten (CMS) untuk mengelola toko online Kawit Fashion dari satu panel.",
    challenge:
      "Toko online Kawit Fashion membutuhkan cara bagi tim internal untuk memperbarui isi toko tanpa bergantung pada pengembang.",
    approach:
      "CMS dibangun sebagai aplikasi web terpisah dari storefront, sehingga tim dapat mengelola konten toko melalui panel admin.",
    solution:
      "Tim Kawit Fashion dapat mengelola isi toko online dari satu panel, sementara pelanggan tetap berbelanja melalui website e-commerce.",
    deliverables: ["UI/UX Design", "CMS E-Commerce"],
    results: [
      { label: "Lingkup", value: "UI/UX + Web App" },
      { label: "Kategori", value: "Informasi Sistem" },
      { label: "Platform", value: "Web" },
    ],
    stack: [],
    // Cover belum ada di Figma.
  },
  {
    slug: "profil-rsu-bahagia-makassar",
    title: "Profil Rumah Sakit",
    client: "RSU Bahagia Makassar",
    categories: ["Profil Perusahaan"],
    industry: "Kesehatan — Rumah Sakit",
    year: "2023",
    services: ["ui-ux-design", "website-development"],
    summary: "Website profil RSU Bahagia Makassar sebagai sumber informasi resmi rumah sakit bagi masyarakat.",
    challenge:
      "Masyarakat membutuhkan sumber informasi resmi tentang rumah sakit yang mudah diakses sebelum memutuskan untuk berkunjung.",
    approach:
      "Website profil disusun dengan struktur informasi yang ringkas agar pengunjung cepat menemukan informasi yang mereka cari.",
    solution:
      "RSU Bahagia Makassar kini memiliki website profil resmi yang memperkenalkan rumah sakit kepada masyarakat.",
    deliverables: ["UI/UX Design", "Website Profil Rumah Sakit"],
    results: [
      { label: "Lingkup", value: "UI/UX + Website" },
      { label: "Kategori", value: "Profil Perusahaan" },
      { label: "Platform", value: "Web" },
    ],
    stack: [],
    // Cover belum ada di Figma.
  },
  {
    slug: "profil-tour-travel-hajj",
    title: "Profil Perusahaan",
    client: "Tour & Travel Hajj",
    categories: ["Profil Perusahaan"],
    industry: "Perjalanan Haji & Umrah",
    year: "2023",
    services: ["ui-ux-design", "website-development"],
    summary:
      "Website profil biro perjalanan haji dan umrah yang menampilkan paket perjalanan, informasi layanan, FAQ, dan kanal kontak.",
    challenge:
      "Calon jamaah perlu membandingkan paket haji dan umrah, memahami harga dan tahapan pendaftaran, serta yakin terhadap kredibilitas biro sebelum menghubungi tim. Biro juga perlu menjawab pertanyaan yang berulang tanpa harus melayaninya satu per satu.",
    approach:
      "Website disusun dari pengenalan hingga kontak: hero dengan ajakan Mulai Sekarang, Tentang Kami dengan video, layanan, tahapan berurutan, lalu FAQ. Top bar memuat telepon, email, jam operasional, dan media sosial, sementara tombol Hubungi Kami selalu terlihat. Tampilan memakai teal tua dan biru muda dengan fotografi Tanah Suci.",
    solution:
      "Calon jamaah dapat menelusuri daftar paket dengan filter Haji dan Umrah, melihat harga, lalu memilih paket. Halaman Tentang Kami dan layanan membangun kepercayaan, tahapan bernomor menjelaskan alurnya, dan FAQ menjawab pertanyaan umum soal pendaftaran. Halaman kontak menampilkan peta lokasi kantor beserta WhatsApp, email, dan media sosial.",
    features: [
      "Daftar Paket — kartu paket dengan filter Haji dan Umrah, harga, dan tombol Pilih Paket.",
      "Profil & Video — bagian Tentang Kami dengan video perkenalan.",
      "Tahapan Bernomor — penjelasan langkah berurutan untuk calon jamaah.",
      "FAQ — pertanyaan umum seputar pendaftaran haji dan umrah dalam accordion.",
      "Kontak Lengkap — peta kantor, WhatsApp, email, dan media sosial.",
    ],
    deliverables: ["UI/UX Design", "Website Profil Perusahaan"],
    results: [
      { label: "Lingkup", value: "UI/UX + Website" },
      { label: "Fitur utama", value: "5 fitur" },
      { label: "Platform", value: "Web responsif" },
    ],
    stack: [],
    cover: cover("tour-travel-hajj"),
  },
  {
    slug: "sistem-antrean-antree",
    title: "Sistem Antrean",
    client: "Antree Indonesia",
    categories: ["Informasi Sistem"],
    industry: "Teknologi — Sistem Manajemen Antrean",
    year: "2023",
    services: ["ui-ux-design", "web-app-development"],
    summary:
      "Panel web Antree.id untuk mengelola antrean, layar nomor antrean, laporan per vendor, dan konten games bagi pelanggan yang menunggu.",
    challenge:
      "Antree.id melayani banyak vendor yang masing-masing mengelola antreannya sendiri. Petugas perlu memanggil dan memindahkan antrean dengan cepat, pelanggan perlu melihat nomor yang sedang dipanggil, dan pengelola membutuhkan laporan jumlah antrean per periode untuk setiap vendor.",
    approach:
      "Panel dibangun dengan sidebar per modul, kartu ringkasan di bagian atas, dan filter rentang tanggal yang dipakai berulang di dasbor dan laporan. Antrean ditampilkan sebagai papan berkolom per status agar progres terlihat sekilas. Tampilan memakai biru cyan Antree.id di atas latar putih.",
    solution:
      "Pengguna masuk melalui halaman login yang juga mendukung akun Google dan Apple. Admin melihat daftar vendor beserta jumlah vendor aktif dan total antrean, lalu membuka laporan per vendor lengkap dengan grafik dan tabel harian. Petugas mengelola antrean dalam kolom Antrian Baru, Dilayani, Dilewati, dan Selesai, menampilkan nomor antrean di layar, membuat QR code, serta mengelola daftar games.",
    features: [
      "Papan Antrean per Status — kolom Antrian Baru, Dilayani, Dilewati, dan Selesai.",
      "Layar Nomor Antrean — tampilan nomor yang sedang dipanggil beserta antrean berikutnya.",
      "Manajemen Vendor — daftar vendor dengan ringkasan vendor aktif dan total antrean.",
      "Laporan & Grafik — laporan antrean per vendor dengan filter rentang tanggal.",
      "QR Code & Games — QR untuk pelanggan dan pengelolaan daftar games.",
      "Login Fleksibel — masuk dengan email atau akun Google dan Apple.",
    ],
    deliverables: ["UI/UX Design", "Aplikasi Web Sistem Antrean", "Dashboard Admin"],
    results: [
      { label: "Lingkup", value: "UI/UX + Web App" },
      { label: "Fitur utama", value: "6 fitur" },
      { label: "Status antrean", value: "4 kolom" },
    ],
    stack: [],
    cover: cover("sistem-antrean-antree"),
  },
  {
    slug: "profil-antree-indonesia",
    title: "Profil Perusahaan",
    client: "Antree Indonesia",
    categories: ["Profil Perusahaan"],
    industry: "Teknologi — Sistem Manajemen Antrean",
    year: "2023",
    services: ["ui-ux-design", "website-development"],
    summary:
      "Website profil Antree.id yang memperkenalkan sistem antrean dengan tiket mobile dan games, serta mengajak bisnis mendaftar demo.",
    challenge:
      "Antree.id perlu menjelaskan kepada calon klien bisnis bagaimana sistem antreannya bekerja dan apa bedanya: pelanggan bisa menunggu dari mana saja sambil bermain games. Penjelasan ini harus berujung pada satu tindakan yang jelas, yaitu mendaftar demo.",
    approach:
      "Website dibuka dengan headline Enjoy Queue Fun with Games dan ilustrasi karakter 3D yang ceria. Tombol Register a Demo hadir di navigasi, hero, dan penutup halaman. Fitur dikelompokkan dalam tab, dan alasan memilih Antree.id disajikan sebagai poin bergambar. Tampilan memakai cyan dan koral dengan bentuk bergelombang.",
    solution:
      "Pengunjung dapat menonton video perkenalan, menjelajahi fitur seperti booking, layanan pesan, dan pelaporan, lalu memahami alurnya: check-in mandiri dengan memindai QR untuk mendapat tiket mobile, kemudian menunggu dari jauh sambil bermain games. Ajakan mendaftar demo dan bertanya via WhatsApp menutup halaman, didukung tombol WhatsApp mengambang dan footer berisi kontak kantor.",
    features: [
      "Register a Demo — ajakan daftar demo di navigasi, hero, dan penutup halaman.",
      "Video Perkenalan — video Antree.id yang tertanam di halaman.",
      "Tab Fitur — booking, layanan pesan, dan pelaporan dalam tab.",
      "Alur Check-in QR — penjelasan tiket mobile dan menunggu sambil bermain games.",
      "Kontak WhatsApp — tombol mengambang dan ajakan bertanya via WhatsApp.",
    ],
    deliverables: ["UI/UX Design", "Website Profil Perusahaan"],
    results: [
      { label: "Lingkup", value: "UI/UX + Website" },
      { label: "Fitur utama", value: "5 fitur" },
      { label: "Platform", value: "Web responsif" },
    ],
    stack: [],
    cover: cover("profil-antree-indonesia"),
  },
  {
    slug: "sports-school-cbi",
    title: "Profil Sekolah Olahraga",
    client: "Yayasan CBI Sport",
    categories: ["Profil Perusahaan"],
    industry: "Pendidikan Olahraga",
    year: "2024",
    services: ["ui-ux-design", "website-development"],
    summary:
      "Website profil CBI Sport School yang menampilkan sekolah mitra, pengurus, profil atlet, kegiatan, dan ajakan mendaftar.",
    challenge:
      "CBI Sport School perlu memperkenalkan programnya kepada orang tua dan calon siswa, sekaligus menunjukkan kredibilitas melalui sekolah yang bekerja sama, pengurus, dan atlet binaannya. Informasi kegiatan dan media juga perlu tersedia di satu tempat.",
    approach:
      "Website disusun dengan navigasi Beranda, Tentang Kami, Media, Atlet, Kegiatan, dan Kontak. Hero dengan tombol Daftarkan Sekarang menjadi ajakan utama. Tampilan memakai hijau tua dengan bentuk organik berwarna cerah dan foto anak yang sedang berolahraga, sehingga terasa energik dan ramah keluarga.",
    solution:
      "Pengunjung dapat melihat daftar sekolah yang bekerja sama dalam carousel, mengenal profil pengurus, dan membuka halaman profil atlet lengkap dengan cabang olahraga dan detail pribadi. Menu Media dan Kegiatan menampung dokumentasi, sementara tombol Masuk tersedia di navigasi.",
    features: [
      "Ajakan Mendaftar — tombol Daftarkan Sekarang di hero.",
      "Sekolah Mitra — carousel sekolah yang bekerja sama dengan programnya.",
      "Profil Pengurus — daftar pengurus CBI Sport School.",
      "Profil Atlet — halaman detail atlet dengan cabang olahraga dan data pribadi.",
      "Media & Kegiatan — menu khusus dokumentasi dan kegiatan sekolah.",
    ],
    deliverables: ["UI/UX Design", "Website Profil Sekolah"],
    results: [
      { label: "Lingkup", value: "UI/UX + Website" },
      { label: "Fitur utama", value: "5 fitur" },
      { label: "Platform", value: "Web responsif" },
    ],
    stack: [],
    cover: cover("sports-school-cbi"),
  },
  {
    slug: "maxfit-indonesia-cbi",
    title: "Profil Maxfit Indonesia",
    client: "Yayasan CBI Sport",
    categories: ["Profil Perusahaan"],
    industry: "Kebugaran & Olahraga",
    year: "2024",
    services: ["ui-ux-design", "website-development"],
    summary:
      "Website profil Maxfit Indonesia untuk menampilkan kelas olahraga, cara daftar, pelatihan pribadi, dokumentasi kegiatan, dan kontak.",
    challenge:
      "Maxfit Indonesia menawarkan beragam kelas olahraga, dari renang hingga bulu tangkis, serta pelatihan pribadi. Calon peserta perlu cepat menemukan kelas yang cocok, memahami cara mendaftar, dan yakin terhadap kegiatan yang sudah berjalan.",
    approach:
      "Navigasi mengikuti pertanyaan calon peserta: Cara Daftar, Kelas, Trainer, Informasi, dan Kontak, dengan tombol Daftar Sekarang di sisi kanan. Tampilan memakai latar gelap dan aksen merah dengan fotografi atlet yang kuat. Langkah pendaftaran dan alasan memilih Maxfit disajikan sebagai poin bernomor.",
    solution:
      "Pengunjung dapat menjelajahi kartu kelas per cabang olahraga, membaca tiga langkah untuk mulai mendapatkan layanan, dan melihat alasan memilih Maxfit. Dokumentasi kegiatan tampil dalam video, sementara halaman kontak memuat peta lokasi, WhatsApp, email, dan media sosial. Tombol WhatsApp mengambang memudahkan pertanyaan langsung.",
    features: [
      "Katalog Kelas — kartu kelas per cabang olahraga seperti renang dan bulu tangkis.",
      "Cara Daftar — langkah bernomor untuk mulai mengikuti kelas.",
      "Pelatihan Pribadi — bagian khusus layanan pelatihan pribadi.",
      "Dokumentasi Kegiatan — video kegiatan dan kejuaraan Maxfit.",
      "Kontak Lengkap — peta lokasi, WhatsApp, email, dan media sosial.",
    ],
    deliverables: ["UI/UX Design", "Website Profil Perusahaan"],
    results: [
      { label: "Lingkup", value: "UI/UX + Website" },
      { label: "Fitur utama", value: "5 fitur" },
      { label: "Platform", value: "Web responsif" },
    ],
    stack: [],
    cover: cover("maxfit-indonesia-cbi"),
  },
  {
    slug: "profil-yayasan-cbi-sport",
    title: "Profil Yayasan",
    client: "Yayasan CBI Sport",
    categories: ["Profil Perusahaan"],
    industry: "Yayasan — Olahraga & Gaya Hidup Sehat",
    year: "2024",
    services: ["ui-ux-design", "website-development"],
    summary:
      "Website profil Yayasan Cendekia Bugar Insani yang menyatukan unit layanannya, dokumentasi kegiatan, dan artikel insight.",
    challenge:
      "Yayasan Cendekia Bugar Insani menaungi beberapa unit, yaitu sekolah olahraga, akademi, penyelenggara event, dan pusat kebugaran. Pengunjung perlu memahami peran yayasan sekaligus menemukan unit yang sesuai kebutuhannya dari satu pintu masuk.",
    approach:
      "Website disusun sebagai payung bagi seluruh unit: navigasi Profil dan Layanan dengan dropdown, hero yang menjelaskan peran yayasan, lalu kartu layanan per unit dengan tombol Lihat Layanan. Tampilan memakai merah marun dengan overlay hangat di atas foto aktivitas olahraga.",
    solution:
      "Pengunjung dapat mengenal peran yayasan dalam membina talenta dan gaya hidup sehat, lalu berpindah ke unit CBI Sport School, CBI Sport Academy, CBI Sport Event Organizer, atau Maxfit Indonesia. Dokumentasi kegiatan ditampilkan lewat video, halaman Insight memuat artikel, dan nomor telepon selalu terlihat di navigasi.",
    features: [
      "Direktori Unit Layanan — kartu untuk empat unit di bawah yayasan.",
      "Navigasi Dropdown — menu Profil dan Layanan yang memuat subhalaman.",
      "Dokumentasi Kegiatan — video kegiatan yayasan.",
      "Insight — halaman artikel seputar olahraga dan gaya hidup sehat.",
      "Kontak di Navigasi — nomor telepon yang selalu terlihat.",
    ],
    deliverables: ["UI/UX Design", "Website Profil Yayasan"],
    results: [
      { label: "Lingkup", value: "UI/UX + Website" },
      { label: "Fitur utama", value: "5 fitur" },
      { label: "Unit layanan", value: "4 unit" },
    ],
    stack: [],
    cover: cover("yayasan-cbi-sport"),
  },
  {
    slug: "sistem-event-olahraga-cbi",
    title: "Sistem Event Olahraga",
    client: "Yayasan CBI Sport",
    categories: ["Informasi Sistem"],
    industry: "Olahraga — Penyelenggaraan Event",
    year: "2024",
    services: ["ui-ux-design", "web-app-development"],
    summary:
      "Web pendaftaran event olahraga Yayasan Cendekia Bugar Insani dengan formulir bertahap untuk kontingen, official, dan peserta hingga pembayaran.",
    challenge:
      "Event olahraga yayasan diikuti kontingen yang membawa official dan banyak peserta dengan kategori pertandingan berbeda. Pendaftaran perlu mengumpulkan data setiap orang secara lengkap, termasuk foto dan data fisik peserta, lalu diselesaikan dengan pembayaran tanpa membuat pendaftar kewalahan.",
    approach:
      "Pendaftaran dipecah menjadi formulir bertahap: Kontingen, Official, Peserta, lalu Pembayaran, dengan penanda langkah di sisi kiri. Data peserta diisi per orang dalam blok Data Ke-1, Ke-2, dan seterusnya. Halaman event memakai foto aksi olahraga dengan overlay merah dan tombol Daftar Sekarang yang menonjol.",
    solution:
      "Pengunjung dapat melihat daftar event dan membuka halaman event tertentu, lalu mendaftarkan kontingen beserta official dan pesertanya, termasuk jenis pertandingan, kategori, foto, tanggal lahir, serta tinggi dan berat badan. Di akhir, pendaftar melihat ringkasan biaya, memilih metode pembayaran seperti transfer bank, dan menekan Bayar Sekarang.",
    features: [
      "Formulir Bertahap — langkah Kontingen, Official, Peserta, dan Pembayaran.",
      "Data Peserta Berulang — blok data per peserta dengan kategori, foto, dan data fisik.",
      "Halaman Event — daftar event dan halaman detail dengan tombol Daftar Sekarang.",
      "Ringkasan Biaya — rincian biaya pendaftaran sebelum membayar.",
      "Pilihan Metode Pembayaran — pemilihan metode seperti transfer bank.",
    ],
    deliverables: ["UI/UX Design", "Aplikasi Web Pendaftaran Event"],
    results: [
      { label: "Lingkup", value: "UI/UX + Web App" },
      { label: "Fitur utama", value: "5 fitur" },
      { label: "Tahap pendaftaran", value: "4 tahap" },
    ],
    stack: [],
    cover: cover("sports-event-cbi"),
  },
  {
    slug: "sistem-keuangan-cbi",
    title: "Sistem Keuangan",
    client: "Yayasan CBI Sport",
    categories: ["Informasi Sistem"],
    industry: "Olahraga — Penyelenggaraan Event",
    year: "2024",
    services: ["ui-ux-design", "web-app-development"],
    summary:
      "Panel Super Admin CBI untuk memantau pendapatan, pendaftaran kontingen, official, dan peserta event, serta mengelola data dan pengguna.",
    challenge:
      "Setiap event olahraga yayasan menghasilkan data pendaftaran dan pendapatan dalam jumlah besar. Pengelola perlu melihat total kontingen, official, dan peserta, memantau pendapatan, serta menarik rekap tanpa menghitung manual dari banyak sumber.",
    approach:
      "Panel dibangun dengan sidebar per modul: Dashboard, Event, Summary Report, Master Data, dan User Management. Dasbor dibuka dengan kartu total lalu grafik pendapatan dan diagram kontingen, sementara modul lain memakai tabel berpaginasi dengan pencarian. Tampilan mengikuti merah identitas CBI.",
    solution:
      "Super admin masuk melalui halaman login khusus, lalu melihat total kontingen, official, dan peserta terdaftar beserta grafik pendapatan. Data pendaftaran ditelusuri per event, termasuk daftar kontingen dan official, sementara Summary Report merangkum pendaftaran beserta nominal biayanya. Master data seperti event dan academy, serta akun pengguna, dikelola dari panel yang sama.",
    features: [
      "Dasbor Pendapatan — kartu total pendaftar dan grafik pendapatan.",
      "Data Pendaftaran per Event — tabel kontingen dan official per event.",
      "Summary Report — rekap pendaftaran beserta nominal biaya.",
      "Master Data — pengelolaan data event dan academy.",
      "User Management — pengelolaan akun pengguna panel.",
    ],
    deliverables: ["UI/UX Design", "Dashboard Admin"],
    results: [
      { label: "Lingkup", value: "UI/UX + Web App" },
      { label: "Fitur utama", value: "5 fitur" },
      { label: "Platform", value: "Web" },
    ],
    stack: [],
    cover: cover("sistem-keuangan-cbi"),
  },
  {
    slug: "e-commerce-bt-acc",
    title: "E-Commerce",
    client: "BT-ACC",
    categories: ["E-Commerce"],
    industry: "Elektronik — Baterai & Aksesori Ponsel",
    year: "2024",
    services: ["ui-ux-design", "website-development"],
    summary:
      "Website katalog baterai dan aksesori ponsel BT-ACC dengan filter merek, produk terlaris, detail produk, dan tautan pembelian ke marketplace.",
    challenge:
      "BT-ACC menjual baterai dan aksesori untuk banyak merek ponsel. Pembeli perlu menemukan produk yang cocok dengan perangkatnya dengan cepat, memahami spesifikasinya, lalu tahu ke mana harus membeli atau meminta penawaran resmi.",
    approach:
      "Navigasi dibagi menjadi Batteries, Catalog, Our Company, Contact Us, Blog, dan FAQs, dengan pencarian dan pemilih bahasa di header. Katalog memakai filter merek berbentuk checkbox. Tampilan memakai merah dan putih dengan foto produk yang ditonjolkan.",
    solution:
      "Pengunjung dapat menyaring katalog berdasarkan merek ponsel, melihat produk terlaris, dan membuka halaman detail yang memuat klasifikasi, deskripsi, serta tautan pembelian ke marketplace dan WhatsApp. Halaman kontak menampilkan peta lokasi, dan tombol WhatsApp mengambang memudahkan permintaan penawaran.",
    features: [
      "Filter Merek — katalog yang dapat disaring per merek ponsel.",
      "Produk Terlaris — bagian Best Seller di katalog.",
      "Detail Produk — klasifikasi, deskripsi, dan catatan penawaran resmi.",
      "Tautan Marketplace — pembelian melalui marketplace dan WhatsApp dari halaman produk.",
      "Pencarian & Pemilih Bahasa — kolom pencarian dan pilihan bahasa di header.",
    ],
    deliverables: ["UI/UX Design", "Website E-Commerce"],
    results: [
      { label: "Lingkup", value: "UI/UX + Website" },
      { label: "Fitur utama", value: "5 fitur" },
      { label: "Platform", value: "Web responsif" },
    ],
    stack: [],
    cover: cover("bt-acc"),
  },
  {
    slug: "e-commerce-clenp-indonesia",
    title: "E-Commerce",
    client: "CLENP Indonesia",
    categories: ["E-Commerce"],
    industry: "Keamanan Rumah — Smart Lock",
    year: "2024",
    services: ["ui-ux-design", "website-development"],
    summary:
      "Website katalog smart lock CLENP yang menampilkan seri produk, metode buka kunci, spesifikasi, dan jalur distributor.",
    challenge:
      "Smart lock CLENP hadir dalam beberapa seri dengan metode buka kunci yang berbeda-beda. Calon pembeli dan mitra distributor perlu memahami perbedaan tiap seri dengan cepat dan menemukan model yang sesuai kebutuhan.",
    approach:
      "Navigasi memuat Catalog, Distributor, Our Company, Article, Contact Us, dan FAQs, dilengkapi pencarian dan pemilih bahasa. Fitur produk diterjemahkan menjadi ikon, seperti fingerprint, password, IC card, dan face ID, agar mudah dipindai. Tampilan memakai putih dan biru dengan foto interior yang bersih.",
    solution:
      "Pengunjung dapat menyaring katalog per seri produk, melihat produk terlaris, dan membuka halaman detail berisi nomor model, warna, serta ikon metode buka kunci. Hero menyorot satu seri lengkap dengan ikon fiturnya, halaman Distributor dan Article melengkapi informasi, dan tombol WhatsApp mengambang tersedia untuk pertanyaan.",
    features: [
      "Filter Seri Produk — katalog yang dapat disaring per seri smart lock.",
      "Ikon Metode Buka Kunci — fingerprint, password, IC card, kunci, dan lainnya.",
      "Detail Spesifikasi — nomor model, warna, dan metode buka kunci per produk.",
      "Produk Terlaris — bagian Best Seller di katalog.",
      "Pencarian & Pemilih Bahasa — kolom pencarian dan pilihan bahasa di header.",
    ],
    deliverables: ["UI/UX Design", "Website E-Commerce"],
    results: [
      { label: "Lingkup", value: "UI/UX + Website" },
      { label: "Fitur utama", value: "5 fitur" },
      { label: "Platform", value: "Web responsif" },
    ],
    stack: [],
    cover: cover("clenp-indonesia"),
  },
  {
    slug: "e-commerce-soltech-indonesia",
    title: "E-Commerce",
    client: "Soltech Indonesia",
    categories: ["E-Commerce"],
    industry: "Teknologi Informasi — Layanan & Perangkat IT",
    year: "2024",
    services: ["ui-ux-design", "website-development"],
    summary:
      "Website Soltech Indonesia yang memadukan toko perangkat IT, paket layanan server, dan profil layanan IT profesional.",
    challenge:
      "Soltech menjual perangkat seperti mesin absensi sekaligus menawarkan jasa IT dalam bentuk paket. Pengunjung perlu bisa membeli produk, membandingkan paket layanan, dan meminta konsultasi dari satu website tanpa alur yang membingungkan.",
    approach:
      "Hero menyediakan dua jalur, yaitu Shop Now untuk belanja dan Live Discussion untuk konsultasi, dengan tombol Free Consultation di navigasi. Navigasi Profile, Service, dan Insight memakai dropdown. Tampilan memakai merah tegas dengan kartu putih membulat.",
    solution:
      "Pengunjung dapat menelusuri produk dengan rating dan tombol tambah ke keranjang, membuka detail produk dengan galeri, tab deskripsi dan spesifikasi, serta tombol berbagi. Paket layanan server ditampilkan beserta harga dan tombol Pesan Sekarang, daftar layanan IT tersedia per bidang, dan testimoni klien menambah keyakinan.",
    features: [
      "Katalog Produk — kartu produk dengan rating dan tombol tambah ke keranjang.",
      "Detail Produk — galeri foto, tab deskripsi dan spesifikasi, serta tombol berbagi.",
      "Paket Layanan Server — perbandingan paket dengan harga dan tombol Pesan Sekarang.",
      "Daftar Layanan IT — layanan seperti IT support dan administrasi jaringan.",
      "Konsultasi Gratis — tombol Free Consultation dan Live Discussion.",
      "Testimoni — kutipan pengalaman pelanggan di beranda.",
    ],
    deliverables: ["UI/UX Design", "Website E-Commerce"],
    results: [
      { label: "Lingkup", value: "UI/UX + Website" },
      { label: "Fitur utama", value: "6 fitur" },
      { label: "Platform", value: "Web responsif" },
    ],
    stack: [],
    cover: cover("soltech-indonesia"),
  },
  {
    slug: "pedulilingkungan-sensync",
    title: "Aplikasi PeduliLingkungan",
    client: "Sensync",
    categories: ["Aplikasi Seluler"],
    industry: "Lingkungan — Pemantauan Kualitas Air",
    year: "2023",
    services: ["ui-ux-design", "mobile-development"],
    summary:
      "Aplikasi seluler Sensync untuk memantau parameter kualitas air dari alat sensor, status perawatan alat, layanan kalibrasi, dan kontrak.",
    challenge:
      "Pelanggan Sensync memasang alat sensor yang mencatat parameter seperti pH, TSS, COD, NH3N, dan debit. Mereka perlu memantau nilainya terhadap baku mutu, menarik data riwayat, dan mengetahui kapan alat terakhir dirawat atau dikalibrasi tanpa harus menghubungi tim terlebih dulu.",
    approach:
      "Aplikasi disusun dengan bottom navigation Beranda, Belanja, Kontak, dan Notifikasi. Angka parameter ditampilkan besar dalam kartu, masing-masing disertai batas baku mutunya. Peringatan alat yang butuh reparasi ditandai merah dengan tautan Hubungi Kami. Tampilan memakai biru muda yang bersih.",
    solution:
      "Pengguna dapat melihat dasbor nilai pH, TSS, COD, NH3N, dan debit, membuka grafik riwayat dengan filter, serta mengunduh datanya. Halaman informasi alat menampilkan tanggal pemeliharaan dan kalibrasi terakhir beserta lokasi alat. Beranda memuat masa berlaku kontrak, poin reward, dan berita, sementara menu Belanja dan layanan kalibrasi tersedia dalam aplikasi.",
    features: [
      "Dasbor Parameter — nilai pH, TSS, COD, NH3N, dan debit beserta baku mutunya.",
      "Grafik & Unduh Data — grafik riwayat parameter dengan filter dan unduhan.",
      "Status Perawatan Alat — tanggal pemeliharaan dan kalibrasi terakhir serta peringatan reparasi.",
      "Kontrak & Poin Reward — masa berlaku kontrak dan poin di beranda.",
      "Layanan Kalibrasi & Belanja — informasi layanan kalibrasi dan menu belanja.",
    ],
    deliverables: ["UI/UX Design", "Aplikasi Seluler"],
    results: [
      { label: "Lingkup", value: "UI/UX + Aplikasi Seluler" },
      { label: "Fitur utama", value: "5 fitur" },
      { label: "Parameter dipantau", value: "5 parameter" },
    ],
    stack: [],
    cover: cover("pedulilingkungan-sensync"),
  },
  {
    slug: "panggilaku-panji-teknologi",
    title: "Aplikasi PanggilAku",
    client: "Panji Teknologi",
    categories: ["Aplikasi Seluler"],
    industry: "Jasa Audit & Sertifikasi ISO",
    year: "2023",
    services: ["ui-ux-design", "mobile-development"],
    summary:
      "Aplikasi seluler PanggilAku untuk menemukan dan memesan auditor ISO berdasarkan standar, tarif, rating, lokasi, dan jadwal.",
    challenge:
      "Perusahaan yang membutuhkan audit ISO sering kesulitan menemukan auditor dengan kompetensi standar yang tepat, membandingkan tarifnya, dan mencocokkan jadwal. Di sisi lain, auditor membutuhkan cara memantau pesanan dan pendapatannya.",
    approach:
      "Aplikasi dibuka dengan pesan singkat Meet your needs auditors in a matter of minutes dan dua pilihan, Register atau Login. Pemesanan dipecah menjadi stepper bernomor dengan tombol Previous dan Next. Tampilan memakai gradasi ungu dengan badge standar ISO berbentuk pil di setiap kartu auditor.",
    solution:
      "Pengguna dapat menelusuri daftar auditor lengkap dengan badge standar ISO, tarif per manday, rating, dan kota, lalu memesan melalui langkah bertahap: memilih layanan dan standar sertifikasi, menentukan tanggal pada kalender ketersediaan, hingga metode pembayaran. Halaman pesanan menampilkan total pendapatan serta jumlah pesanan aktif, berhasil, dan dibatalkan.",
    features: [
      "Direktori Auditor — kartu auditor dengan badge standar ISO, tarif per manday, rating, dan lokasi.",
      "Pemesanan Bertahap — stepper dari pilihan layanan hingga metode pembayaran.",
      "Pilihan Standar Sertifikasi — pemilihan standar seperti ISO 9001 dan ISO 14001.",
      "Kalender Ketersediaan — penanda tanggal yang tersedia dan tidak tersedia.",
      "Ringkasan Pesanan & Pendapatan — tab pesanan aktif, berhasil, dan dibatalkan beserta total pendapatan.",
    ],
    deliverables: ["UI/UX Design", "Aplikasi Seluler"],
    results: [
      { label: "Lingkup", value: "UI/UX + Aplikasi Seluler" },
      { label: "Fitur utama", value: "5 fitur" },
      { label: "Platform", value: "Aplikasi seluler" },
    ],
    stack: [],
    cover: cover("panggilaku-panji-teknologi"),
  },
  {
    slug: "olaedu-pejuang-edukasi",
    title: "Aplikasi OlaEdu",
    client: "Pejuang Edukasi Indonesia",
    categories: ["Aplikasi Seluler", "Sistem Manajemen Pembelajaran"],
    industry: "Pendidikan — Kursus Online",
    year: "2021",
    services: ["ui-ux-design", "mobile-development"],
    summary:
      "Aplikasi seluler OlaEdu untuk menemukan dan membeli kursus online serta bootcamp, lalu melanjutkan belajar dengan progres yang tercatat.",
    challenge:
      "OlaEdu menawarkan kursus online dan bootcamp di berbagai bidang seperti desain, front-end, dan back-end. Calon peserta perlu menemukan kursus yang relevan di antara banyak pilihan, melihat harga dan ulasan sebelum membeli, lalu kembali ke materi yang sedang dipelajari dengan mudah.",
    approach:
      "Aplikasi dibuka dengan ajakan Nourish your inner skills dan tombol Join yang mencolok. Beranda menyapa pengguna, menyediakan pencarian, dan chip kategori untuk menyaring kursus. Konten disusun dalam baris horizontal dengan See all. Tampilan memakai gradasi biru muda dan hijau mint dengan kartu membulat.",
    solution:
      "Pengguna dapat mencari kursus dan menyaringnya per kategori atau jenis, seperti online course dan bootcamp, melihat harga coret dan harga promo beserta rating di tab Shop, lalu mendaftar melalui banner Enroll Now. Bagian Let's keep moving menampilkan progres materi yang sedang diikuti, dan rekomendasi kursus membantu pengguna memilih materi berikutnya.",
    features: [
      "Katalog Kursus & Bootcamp — baris online course dan bootcamp dengan See all.",
      "Pencarian & Filter Kategori — chip kategori seperti Design, Front-End, dan Back-End.",
      "Harga Promo & Rating — harga coret, harga promo, dan rating di setiap kursus.",
      "Progres Belajar — bagian Let's keep moving dengan progress bar per kursus.",
      "Rekomendasi Kursus — daftar kursus yang direkomendasikan di beranda.",
    ],
    deliverables: ["UI/UX Design", "Aplikasi Seluler"],
    results: [
      { label: "Lingkup", value: "UI/UX + Aplikasi Seluler" },
      { label: "Fitur utama", value: "5 fitur" },
      { label: "Jenis program", value: "Kursus + bootcamp" },
    ],
    stack: [],
    cover: cover("olaedu-pejuang-edukasi"),
  },
];
