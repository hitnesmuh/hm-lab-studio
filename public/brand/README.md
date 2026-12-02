# HM Lab Studio — Logo master (SVG)

Master vektor logo HM Lab Studio. Semua file berwarna tunggal (monokrom), tanpa metadata editor, tanpa ketergantungan font (wordmark sudah dikonversi ke _outline path_).

## Varian

| File | Isi | viewBox | Pakai di |
| :--- | :-- | :------ | :------- |
| `hm-lab-studio-logo-mark-ink.svg` / `-white.svg` | Monogram HM saja | `0 0 1464 740` | Avatar, badge, favicon, ruang sempit |
| `hm-lab-studio-logo-horizontal-ink.svg` / `-white.svg` | Monogram + wordmark "HM LAB STUDIO" di kanan | `0 0 5495.8 740` | Header, footer, dokumen, signature |
| `hm-lab-studio-logo-stacked-ink.svg` / `-white.svg` | Monogram di atas wordmark (lebar wordmark = lebar monogram) | `0 0 1464 937.9` | Cover, OG image, merchandise, layout persegi |

- `-ink` untuk latar terang, `-white` untuk latar gelap.
- Di dalam situs, monogram dipakai lewat `LogoMark` (`src/components/logo.tsx`, `fill="currentColor"`); favicon ada di `src/app/icon.svg` (kotak ink membulat + monogram putih, agar tetap terbaca di 16 px).

## Warna

| Nama | Hex |
| :--- | :-- |
| Ink | `#0A0E1A` |
| White | `#FFFFFF` |

Hanya dua warna ini. Tidak ada gradasi, bayangan, atau warna aksen pada logo.

## Konstruksi

- Grid monogram 1464 × 740 unit; radius sudut seragam 40 unit (sudut luar dan dalam).
- Lebar setiap potongan (slot) = **189 unit**. Potongan H miring 1:2 (26,57°), potongan M miring 20°.
- Wordmark: Montserrat SemiBold (600), huruf kapital, di-_outline_.
  - Horizontal: tinggi kapital = 30% tinggi monogram, tracking 0,3 em, jarak ke monogram 260 unit (±0,35 × tinggi monogram).
  - Stacked: tracking 0,28 em, lebar tinta wordmark = lebar monogram, jarak ke monogram 110 unit (= tebal palang H).

## Clear space

**X = lebar satu potongan diagonal monogram (189 unit ≈ ¼ tinggi monogram).** Sisakan ruang kosong minimal X di keempat sisi logo (semua varian). File SVG dipotong rapat ke tepi logo — clear space tidak termasuk di dalam file, tambahkan lewat layout.

## Ukuran minimum

| Varian | Digital | Cetak |
| :----- | :------ | :---- |
| Mark | tinggi 16 px (lebar ±32 px) | lebar 10 mm |
| Horizontal | tinggi 24 px (lebar ±178 px) | lebar 35 mm |
| Stacked | lebar 120 px | lebar 25 mm |

Di bawah ukuran tersebut pakai varian mark, atau favicon untuk 16–32 px.

## Do

- Gunakan file SVG master apa adanya; skala proporsional (kunci rasio).
- Pakai `-ink` di latar terang dan `-white` di latar gelap/foto gelap dengan kontras cukup.
- Jaga clear space minimal X.

## Don't

- Jangan menulis ulang wordmark dengan font lain atau mengubah teks (nama resmi: **HM Lab Studio**; jangan "H&M Studio").
- Jangan meregangkan, memiringkan, memutar, atau mengubah sudut potongan.
- Jangan memberi warna lain, gradasi, outline/stroke, atau bayangan.
- Jangan menaruh logo di atas foto/pola ramai tanpa latar yang cukup kontras.
- Jangan menyusun ulang posisi monogram dan wordmark di luar varian horizontal/stacked.
