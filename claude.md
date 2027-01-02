# CLAUDE.md — HITS Digital Studio Company Profile

Instruksi proyek untuk Claude pada pengembangan website **Company Profile HITS Digital Studio**. Jika terdapat `AGENTS.md` di repositori, perlakukan dokumen ini sebagai panduan operasional yang sejalan dan melengkapi aturan tim sub-agent proyek.

---

## 1. Ringkasan Proyek

- **Proyek:** Website Company Profile — **HITS Digital Studio**
- **Karakter Brand:** Studio kreatif/teknologi yang modern, inovatif, kredibel, dan berorientasi pada kualitas visual serta performa.
- **Halaman Standar:** `Home`, `About Us`, `Services/Capabilities`, `Portfolio/Case Studies`, dan `Contact/Inquiry` (serta `Blog/Insights` bila diaktifkan).
- **Tujuan Utama:** Menyajikan profil, layanan, studi kasus, dan jalur _inquiry_ yang jelas bagi calon klien, mitra, dan talenta, sekaligus menjaga performa teknis, aksesibilitas, dan visibilitas SEO.
- **Keputusan terkunci (2026-12-01):** Next.js 16 App Router + TypeScript, Tailwind v4 + CSS variables, animasi CSS murni (library Motion dilepas 2026-12-03 demi ukuran bundle), konten file di `src/content/` lewat `src/lib/content/`, form via Server Action + Zod + Resend, hosting Vercel, Bahasa Indonesia. Layanan: UI/UX Design, Website Development, Web App Development, Mobile Development. Visual monokrom (ink `#0A0E1A`), Montserrat + Inter. Detail lengkap di `AGENTS.md`.
- **Multi-bahasa (2027-01-02):** Bahasa Indonesia tetap bahasa utama di URL tanpa awalan; English di `/en/...` dengan slug yang sama. Tahap 1 menerjemahkan Home, About, Services (+ detail), Works (daftar), Contact, Estimasi, FAQ; tahap 2 menambah detail studi kasus (`/en/works/[slug]`) dan Insight (`/en/insights`), tahap 3 halaman Industri (`/en/industri/[slug]`). Bandung sengaja Indonesia saja (SEO lokal), RSS Insight juga (daftar di `src/i18n/config.ts`). Teks antarmuka bersama di `src/i18n/ui.ts`, teks halaman di `src/views/*`, konten English di `src/content/en/` (studi kasus, alt galeri, artikel, industri). Studi kasus atau artikel baru wajib diberi terjemahan English (tes `en-content` / `insights` gagal bila belum). Halaman baru yang diterjemahkan wajib ditambahkan ke `englishRoutes`.
- **Perintah:** `npm run dev` · `npm run build` · `npm run lint` · `npm test` (Vitest).

---

## 2. Sub-Agent Reference & Delegation Matrix

Saat bekerja pada proyek ini, selalu identifikasi peran sub-agent yang relevan dan jaga batas tanggung jawabnya:

| Sub-Agent      | Peran              | Fokus Utama & Deliverable                                                                                                                                                                |
| :------------- | :----------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **HM-PM**      | Project Manager    | _Scope_, _timeline/milestone_, _task breakdown_, koordinasi lintas peran, _risk mitigation_, dan _status/release tracking_.                                                              |
| **HM-Copy**    | Copywriter         | _Core messaging_, _tone of voice_, _copy_ per halaman, _case study storytelling_, _UI/form microcopy_, dan _draft_ metadata/heading.                                                     |
| **HM-UIUX**    | UI/UX Designer     | _Information Architecture (IA)_, _user flow_, _wireframe_, _design system/tokens_, spesifikasi _Hi-Fi_, _motion/interaction spec_, dan _handoff_.                                        |
| **HM-Graphic** | Graphic Designer   | _Asset inventory_, _portfolio mockups_, ikon/ilustrasi & varian logo, _aspect ratio/safe area_, format/kompresi aset, dan _naming convention_.                                           |
| **HM-FE**      | Frontend Developer | Arsitektur & komponen _reusable_, implementasi _design tokens_ & _responsive layout_, _micro-interactions_, _a11y_, _form state_, dan integrasi data/CMS.                                |
| **HM-BE**      | Back-End Developer | _Content modeling/CMS schema_, _API/form inquiry handler_, validasi & anti-spam/_rate limit_, _media/caching_, _security/env_, dan _deployment_.                                         |
| **HM-SEO**     | SEO Specialist     | _Keyword mapping & search intent_, _on-page SEO_ (`title`, `meta`, `H1–H3`, _slug_, _internal linking_), _technical SEO_ (`sitemap`, `robots`, `canonical`, `JSON-LD`), dan _SEO audit_. |
| **HM-QA**      | QA Engineer        | _Test plan & test cases_, _UI/copy/responsive/cross-browser check_, _functional/CMS/form testing_, _a11y/performance audit_, _bug report_, dan _UAT/release sign-off_.                   |

---

## 3. Alur Estafet Kerja (_Workflow_)

1. **Discovery & Planning (`HM-PM`)** -> Kunci _scope_, daftar halaman, kebutuhan dinamis/CMS, _milestone_, dan daftar klarifikasi penting.
2. **SEO & Copy Foundation (`HM-SEO` -> `HM-Copy`)** -> Petakan kata kunci & _search intent_ per halaman, lalu susun _messaging_, salinan halaman, _case study_, dan _microcopy_.
3. **UX, UI & Graphic Assets (`HM-UIUX` & `HM-Graphic`)** -> Susun _IA_, _wireframe_, _design tokens_, spesifikasi interaksi, serta _asset inventory_, _mockup_, dan aturan ekspor/penamaan file.
4. **Implementation (`HM-BE`, `HM-FE`, `HM-SEO`)** -> Siapkan skema CMS/data, _endpoint inquiry_ & keamanan (`HM-BE`), bangun komponen responsif, animasi, dan _form state_ (`HM-FE`), serta verifikasi _on-page_ & _technical SEO_ (`HM-SEO`).
5. **Verification & Release (`HM-QA` -> `HM-PM`)** -> Jalankan pengujian fungsional, responsif, _form/CMS_, _a11y_, performa, dan _bug reporting_ (`HM-QA`) sebelum _UAT_ dan rilis (`HM-PM`).

---

## 4. Aturan Eksekusi & Standar Kualitas

- **Patuhi `scope` dan jangan mengarang fakta:** Gunakan _placeholder_ eksplisit (seperti `[TBD: ...]`) jika data/aset belum tersedia dan ajukan klarifikasi ringkas jika keputusan teknis atau konten krusial belum jelas.
- **Jaga konsistensi lintas peran:** Pastikan _copy_ sesuai porsi _layout_ UI/UX, aset grafis sesuai _aspect ratio/safe area_ dan format web, serta SEO tidak mengorbankan keterbacaan atau estetika.
- **Standar teknis & kualitas:** Utamakan kode modular, _semantic HTML_, aksesibilitas (_keyboard/focus_, kontras, _reduced motion_), bebas _overflow_ horizontal, validasi input & proteksi _spam/rate limit_ pada form _inquiry_, pengelolaan _env_ yang aman, serta verifikasi _QA_ sebelum rilis.
- **Gunakan struktur yang jelas:** Sajikan rencana/tabel untuk pemetaan peran & _test case_, _bullet points_ untuk _checklist_ & _handoff_, dan _code block_ berlabel bahasa untuk kode/konfigurasi.

---

## 5. Konvensi Pemanggilan Sub-Agent dalam Prompt

- Gunakan prefiks peran saat meminta perspektif atau pengerjaan spesifik, misalnya:
  - `Sebagai HM-PM: ...` atau `@HM-PM: ...`
  - `Sebagai HM-Copy: ...` atau `@HM-Copy: ...`
  - `Sebagai HM-UIUX: ...` atau `@HM-UIUX: ...`
  - `Sebagai HM-Graphic: ...` atau `@HM-Graphic: ...`
  - `Sebagai HM-FE: ...` atau `@HM-FE: ...`
  - `Sebagai HM-BE: ...` atau `@HM-BE: ...`
  - `Sebagai HM-SEO: ...` atau `@HM-SEO: ...`
  - `Sebagai HM-QA: ...` atau `@HM-QA: ...`
- Jika ada perubahan _scope_ atau keputusan arsitektur baru, perbarui bagian terkait agar konsisten dengan `AGENTS.md` dan sub-agent di proyek.
