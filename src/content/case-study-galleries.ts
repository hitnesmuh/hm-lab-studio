/**
 * Galeri "Tampilan Desain" per studi kasus (HM-Graphic).
 * Setiap gambar adalah potongan dari cover proyek di `public/images/works/`
 * (tanpa upscale). Cover 600×390, atau cover yang hanya punya 2 layar utuh, menghasilkan 2 potongan.
 */
export type GalleryImage = { src: string; alt: string; width: number; height: number };

const img = (slug: string, n: number, width: number, height: number, alt: string): GalleryImage => ({
  src: `/images/works/gallery/works-${slug}-gallery-0${n}-${width}x${height}.webp`,
  alt,
  width,
  height,
});

const set = (slug: string, width: number, height: number, alts: string[]) =>
  alts.map((alt, i) => img(slug, i + 1, width, height, alt));

export const caseStudyGalleries: Record<string, GalleryImage[]> = {
  "undangan-pernikahan-digital": set("undangan-pernikahan-digital", 375, 500, [
    "Halaman depan undangan dengan nama mempelai contoh di bingkai renda, polaroid bunga, dan lencana tanggal acara",
    "Bagian Tanggal acara berisi kalender Juli 2027 dengan tanggal acara ditandai dan hitung mundur hari, jam, menit, detik",
    "Kartu Resepsi berisi tanggal, jam, nama gedung contoh, tombol Buka peta, dan Simpan ke kalender",
  ]),
  "piggy-money-manager": set("piggy-money-manager", 270, 360, [
    "Beranda Piggy dengan total saldo, ringkasan pemasukan dan pengeluaran, serta tombol Pemasukan, Pengeluaran, dan Transfer",
    "Halaman Anggaran berisi total pengeluaran nyata terhadap batas terencana dan sisa anggaran per kategori",
    "Halaman Target Keuangan dengan progres Dana darurat, Liburan ke Bali, dan Laptop baru",
  ]),
  "sistem-penggantian-biaya-sectoor": set("sistem-penggantian-biaya-sectoor", 340, 460, [
    "Layar QR Code berisi kode QR untuk dipindai nasabah beserta tautan transaksi yang dapat disalin",
    "Beranda kurir Jhon Doe dengan ringkasan pekerjaan sukses dan daftar Jadwal Hari Ini berisi lokasi pickup",
    "Formulir Rincian Penerimaan Uang berisi jumlah lembar per pecahan rupiah, total penerimaan, dan tombol Simpan",
  ]),
  "cms-penggantian-biaya-sectoor": set("cms-penggantian-biaya-sectoor", 440, 330, [
    "Dashboard CMS dengan grafik batang Jumlah Nasabah dan Jumlah Lokasi serta ringkasan Serah Terima Uang",
    "Halaman Formulir Penambahan Lokasi dengan daftar lokasi dan pemilih jam operasional",
    "Halaman Detail Serah Terima Uang berisi rincian penerimaan uang dan informasi petugas",
  ]),
  "e-commerce-neo-group": set("e-commerce-neo-group", 520, 390, [
    "Hero situs Neo bertuliskan Neo YOU Starts Here dengan visual kapsul berisi sayur dan buah",
    "Kartu kategori produk Sportswear dengan foto model serta label kategori Neo Herbal, Neo Skin, dan Neo Market",
    "Halaman detail produk Sportswear dengan deskripsi dan pilihan varian Singlet Hitam Size XL",
  ]),
  "cms-neo-group": set("cms-neo-group", 440, 330, [
    "Dashboard CMS Neo dengan ringkasan saldo, grafik batang Bar Transaction, dan bagian Dealers Ranking",
    "Halaman List Products berisi kartu produk suplemen herbal dan formulir Add New Product",
    "Tabel List Orders berisi tanggal, ID pesanan, nama pelanggan, total pembayaran, dan status pesanan",
  ]),
  "multi-level-marketing-neo-group": set("multi-level-marketing-neo-group", 340, 460, [
    "Layar login aplikasi dengan kolom email, password, opsi Remember Me, dan tautan Forgot Password",
    "Beranda dealer Jhon Doe dengan total komisi, tautan referal, statistik penjualan, dan progres misi Total Sales Team",
    "Daftar List Commissions berisi ID transaksi, nominal komisi, status Finish, dan produk yang terjual",
  ]),
  "dashboard-dinas-pmstp-sumedang": set("dashboard-dinas-pmstp-sumedang", 440, 330, [
    "Dashboard Monitoring NIB #SumedangBeyondSehati dengan kartu target dan capaian serta grafik Sebaran Data NIB Per Kecamatan",
    "Dashboard Investasi menuju #SumedangMELESAT dengan nilai target dan realisasi serta grafik batang Per Sektor",
    "Grafik batang Top 20 Desa dengan tooltip nilai, di atas panel Monitoring NIB",
  ]),
  "kasir-tantri": set("kasir-tantri", 420, 420, [
    "Ilustrasi layar kasir Tantri dengan kolom pencarian, filter kategori menu, dan kartu menu bertombol Tambah",
    "Ilustrasi panel Antrean Pesanan berisi nomor meja, nomor order, dan status Diproses, Siap Saji, atau Baru",
    "Ilustrasi layar Pembayaran di ponsel dengan total tagihan dan pilihan Tunai, QRIS, Kartu Debit, atau E-Wallet",
  ]),
  "lms-diagnos": set("lms-diagnos", 320, 240, [
    "Halaman detail kursus dengan video pembelajaran, deskripsi Tentang Course, dan Daftar Topik yang Akan Dipelajari",
    "Katalog Kursus Diagnos Laboratorium berisi kartu kursus bergambar dan bagian footer situs",
  ]),
  "e-commerce-diagnos": set("e-commerce-diagnos", 320, 240, [
    "Hero katalog Diagnos bertuliskan Temukan Beragam Produk Unggulan dalam Katalog Kami dengan foto tenaga medis",
    "Deretan kartu produk dan layanan kesehatan lengkap dengan gambar dan harga",
  ]),
  "laboratorium-klinis-diagnos": set("laboratorium-klinis-diagnos", 320, 240, [
    "Beranda Diagnos dengan hero #SehatmuJadiLebihMudah dan awal bagian Solusi Diagnostik untuk Kesehatan Anda",
    "Bagian Solusi Diagnostik berisi kartu layanan laboratorium serta banner Event & Promo Terbaru",
  ]),
  "aplikasi-pelanggan-tantri": set("aplikasi-pelanggan-tantri", 270, 360, [
    "Beranda aplikasi Tantri dengan promo, kartu QR Membership, dan daftar Food Bazar",
    "Layar menu dengan kartu Spicy Chicken Burger dan Smoke Double Beef serta kartu poin Mercoin H&M Cafe Bandung",
  ]),
  "menu-qr-pemesanan-online-tantri": set("menu-qr-pemesanan-online-tantri", 270, 360, [
    "Halaman menu H&M Cafe Bandung dengan foto restoran, tombol Reservasi, dan pencarian menu",
    "Layar Informasi Order dengan status pesanan, tombol Hubungi Penjual dan Split Bill, serta layar Cari Alamat",
  ]),
  "profil-satu-seller": set("profil-satu-seller", 440, 330, [
    "Hero Jadiseller bertuliskan Daftar 1 Menit Buat Dapetin Jutaan Rupiah dengan tombol Gabung Sekarang",
    "Bagian Bagaimana jadiseller Dapat Membantu Bisnis Kamu berisi empat kartu keunggulan bergambar, di atas judul Event & Promo Terbaru",
  ]),
  "profil-tour-travel-hajj": set("profil-tour-travel-hajj", 440, 330, [
    "Hero Welcome to Tours and Travel berlatar foto Masjidil Haram dengan tombol Mulai Sekarang",
    "Bagian Tentang Kami berisi video Kakbah dan deskripsi About Tour & Travel",
  ]),
  "sistem-antrean-antree": set("sistem-antrean-antree", 440, 330, [
    "Halaman login Welcome to antree.id dengan ilustrasi orang mengantre",
    "Laporan antrean Bank Mandiri dengan ringkasan total dan grafik batang performa",
    "Layar Nomor Antrian yang menampilkan nomor A0001 beserta daftar nomor berikutnya",
  ]),
  "profil-antree-indonesia": set("profil-antree-indonesia", 440, 330, [
    "Hero antree.id bertuliskan Enjoy Queue Fun with Games! dengan ilustrasi 3D dan tombol Register Demo Now",
    "Bagian video perkenalan Antree serta Why Customers Choose and Rely on Our Queuing System?",
  ]),
  "sports-school-cbi": set("sports-school-cbi", 440, 330, [
    "Hero Selamat Datang di CBI Sport School dengan foto anak membawa bola basket dan tombol Daftarkan Sekarang",
    "Carousel List Sekolah yang Bekerjasama berisi logo sekolah mitra, di atas bagian Profil Pengurus",
  ]),
  "maxfit-indonesia-cbi": set("maxfit-indonesia-cbi", 440, 330, [
    "Hero Maxfit.id bertuliskan Temukan Semua Jenis Olahraga Dunia! dengan foto petinju dan tombol Lihat Kelas Lainnya",
    "Bagian Dokumentasi Kegiatan Maxfit.id dengan video kejuaraan serta kartu Temukan Alasan Anda, Pelatihan Pribadi, dan Pilih Kelas Anda",
  ]),
  "profil-yayasan-cbi-sport": set("profil-yayasan-cbi-sport", 440, 330, [
    "Hero Peran Yayasan Cendekia Bugar Insani dalam Mengembangkan Talenta dan Gaya Hidup Sehat dengan tombol Temukan Layanan Kami",
    "Bagian Layanan Yayasan Cendekia Bugar Insani berisi kartu CBI Sport School, CBI Sport Academy, CBI Sport Event Organizer, dan Maxfit Indonesia",
  ]),
  "sistem-event-olahraga-cbi": set("sistem-event-olahraga-cbi", 440, 330, [
    "Beranda event bertuliskan Yayasan Cendekia Bugar Insani Dengan Menginspirasi Melalui Event Olahraga dengan tombol Lihat Event Lainnya",
    "Halaman event KEJURPROV ASBD dengan foto pertandingan judo dan tombol Daftar Sekarang",
    "Formulir Form Register Event Olahraga dengan langkah Kontingen, Official, dan Peserta",
  ]),
  "sistem-keuangan-cbi": set("sistem-keuangan-cbi", 440, 330, [
    "Halaman login Masuk ke Super Admin CBI berlatar foto peralatan olahraga",
    "Dashboard dengan total kontingen, official, dan peserta serta diagram lingkaran Kontingen dan grafik batang Pendapatan",
    "Tabel data Official dengan menu samping Event, Master Data, dan User Management",
  ]),
  "e-commerce-bt-acc": set("e-commerce-bt-acc", 440, 330, [
    "Hero BT-ACC bertuliskan Empower Your Devices with Long-lasting Performance dengan foto baterai ponsel",
    "Halaman katalog dengan filter merek ponsel dan kartu produk Best Seller CLP-LK-101",
  ]),
  "e-commerce-clenp-indonesia": set("e-commerce-clenp-indonesia", 440, 330, [
    "Hero produk XingJi Smart Lock dengan ikon fitur seperti Face Id, Fingerprint, dan Password",
    "Halaman katalog dengan filter kategori smart lock dan kartu produk Best Seller CLP-LK-101",
  ]),
  "e-commerce-soltech-indonesia": set("e-commerce-soltech-indonesia", 440, 330, [
    "Hero Soltech bertuliskan Experience Seamless Solutions with Our Professional IT Service dengan tombol Shop Now",
    "Bagian kanan hero dengan foto pelanggan sedang menelepon dan tombol Free Consultation",
  ]),
  "pedulilingkungan-sensync": set("pedulilingkungan-sensync", 270, 360, [
    "Layar Dashboard Spinning berisi nilai PH, TSS, COD, NH3N, dan debit air limbah",
    "Layar lokasi alat dengan tombol Hubungi Kami, informasi pemeliharaan dan kalibrasi terakhir, serta peringatan reparasi",
    "Layar pembuka aplikasi dengan logo Sensync",
  ]),
  "panggilaku-panji-teknologi": set("panggilaku-panji-teknologi", 270, 360, [
    "Daftar auditor dengan label sertifikasi ISO, tarif per mandays, rating, dan lokasi",
    "Layar pembuka Panggilaku bertuliskan Meet your needs auditors in a matter of minutes dengan tombol Register dan Login",
    "Layar Details Order untuk memilih Standard Certification ISO 9001:2015 atau ISO 14001:2015",
  ]),
  "olaedu-pejuang-edukasi": set("olaedu-pejuang-edukasi", 320, 240, [
    "Layar pembuka OlaEdu bertuliskan Nourish your inner skills with OlaEdu dengan tombol Join",
    "Beranda dengan pencarian, filter kategori kursus, banner #OlaEduForFuture, dan bagian Online Course",
    "Layar Find Your Course dengan pencarian, filter kategori, dan banner promo #JADICEPE",
  ]),
};
