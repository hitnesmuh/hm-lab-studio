# HITS Digital Studio — Logo master (SVG)

Master vektor logo HITS Digital Studio. File tanpa metadata editor dan tanpa ketergantungan font (wordmark sudah dikonversi ke _outline path_, tidak ada `<text>`).

## Varian

| File | Isi | viewBox | Pakai di |
| :--- | :-- | :------ | :------- |
| `hits-digital-studio-logo-mark-ink.svg` / `-white.svg` | Mark "Hi" saja | `0 0 660 740` | Avatar, badge, favicon, ruang sempit |
| `hits-digital-studio-logo-horizontal-ink.svg` / `-white.svg` | Mark + wordmark "HITS / DIGITAL STUDIO" di kanan | `0 0 2413.8 740` | Header, footer, dokumen, signature |
| `hits-digital-studio-logo-stacked-ink.svg` / `-white.svg` | Mark di atas wordmark, rata tengah | `0 0 1052.6 1318` | Cover, OG image, merchandise, layout persegi |

- `-ink` untuk latar terang (semua bagian ink, termasuk titik).
- `-white` untuk latar ink/gelap: mark & wordmark putih, **titik mark berwarna aksen lime**.
- Di dalam situs, mark dipakai lewat `LogoMark` (`src/components/logo.tsx`, monokrom `fill="currentColor"` agar aman di tema terang dan gelap). Favicon ada di `src/app/icon.svg` (kotak ink membulat + mark putih, titik lime).

## Konsep

Mark adalah ligatur **"Hi"** dari huruf awal HITS: dua tiang tebal membentuk H, palangnya naik ke kanan dengan kemiringan **20°** (motif potongan diagonal warisan brand sebelumnya) dan menyatu dengan tiang kanan yang sekaligus menjadi huruf "i". Titik "i" dipotong sejajar 20° — satu-satunya bagian yang boleh diberi aksen lime. Palang yang naik menyiratkan pertumbuhan/"hit".

## Warna

| Nama | Hex | Peran |
| :--- | :-- | :---- |
| Ink | `#0A0E1A` | Warna utama logo di latar terang; latar favicon |
| White | `#FFFFFF` | Warna logo di latar gelap |
| Lime (aksen) | `#C6FF3D` | Hanya titik mark, hanya di atas latar ink/gelap |

Tidak ada gradasi, bayangan, atau stroke.

## Konstruksi

- Grid mark 660 × 740 unit. Tiang 220 unit, palang 180 unit (vertikal), celah titik ±60 unit tegak lurus.
- Semua sisi miring = 20°. Radius sudut luar 40 unit, sudut dalam 18 unit.
- Wordmark: "HITS" Montserrat ExtraBold (800), tinggi kapital 440 unit (≈ 0,6 × tinggi mark), tracking 0,04 em; "DIGITAL STUDIO" Montserrat SemiBold (600), tinggi kapital 100 unit, tracking diatur agar lebarnya sama dengan "HITS".
- Horizontal: jarak mark → wordmark 210 unit; "HITS" rata atas dengan mark, "DIGITAL STUDIO" rata bawah.
- Stacked: jarak mark → "HITS" 120 unit, "HITS" → "DIGITAL STUDIO" 90 unit.

## Clear space

**X = lebar tiang mark (220 unit ≈ 0,3 × tinggi mark).** Sisakan ruang kosong minimal X di keempat sisi (semua varian). File SVG dipotong rapat ke tepi logo — clear space ditambahkan lewat layout.

## Ukuran minimum

| Varian | Digital | Cetak |
| :----- | :------ | :---- |
| Mark | tinggi 16 px | tinggi 8 mm |
| Horizontal | tinggi 40 px (lebar ±130 px) | lebar 35 mm |
| Stacked | lebar 96 px | lebar 25 mm |

Di bawah ukuran tersebut pakai varian mark, atau favicon untuk 16–32 px. Di header situs, mark dipasangkan dengan teks live "HITS Digital Studio" (komponen `Logo`).

## Do

- Gunakan file SVG master apa adanya; skala proporsional (kunci rasio).
- Pakai `-ink` di latar terang dan `-white` di latar ink/foto gelap dengan kontras cukup.
- Jaga clear space minimal X.

## Don't

- Jangan memakai lime untuk teks, wordmark, atau bagian mark selain titik; jangan pernah lime di atas latar putih/terang.
- Jangan menulis ulang wordmark dengan font lain atau mengubah teks (nama resmi: **HITS Digital Studio**).
- Jangan meregangkan, memiringkan, memutar, atau mengubah sudut 20°.
- Jangan memberi warna lain, gradasi, outline/stroke, atau bayangan.
- Jangan menaruh logo di atas foto/pola ramai tanpa latar yang cukup kontras.
- Jangan menyusun ulang posisi mark dan wordmark di luar varian horizontal/stacked.
