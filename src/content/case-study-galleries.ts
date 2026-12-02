/**
 * Galeri "Tampilan Desain" per studi kasus (HM-Graphic).
 * Setiap gambar adalah potongan dari cover proyek di `public/images/works/`
 * (tanpa upscale). Cover 600×390 hanya menghasilkan 2 potongan agar tetap tajam.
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
};
