<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md — HITS Digital Studio Company Profile

> Direkonstruksi pada 2026-12-01 dari `CLAUDE.md` dan definisi sub-agent di `.claude/agents/`, setelah versi asli tertimpa. Tinjau dan lengkapi bila ada aturan asli yang hilang.

Panduan operasional tim sub-agent untuk website **Company Profile HITS Digital Studio**. Dokumen ini sejalan dengan `CLAUDE.md`. Jika keduanya bertentangan, keputusan terbaru stakeholder yang berlaku, lalu kedua dokumen diperbarui.

---

## 1. Konteks Proyek

- **Brand:** HITS Digital Studio — studio kreatif & teknologi yang modern, inovatif, kredibel, dan berorientasi pada kualitas visual serta performa.
- **Halaman:** Home, About, Services (+ 4 detail layanan), Works/Case Studies (+ detail), Contact/Inquiry.
- **Layanan:** UI/UX Design, Website Development, Web App Development, Mobile Development.
- **Audiens:** calon klien bisnis/startup (founder, product lead, marketing lead), mitra kolaborasi, dan talenta.
- **Bahasa:** Bahasa Indonesia (struktur siap untuk Bahasa Inggris).

## 2. Keputusan Teknis yang Terkunci

| Area | Keputusan |
| :-- | :-- |
| Framework | Next.js 16 App Router + TypeScript (`src/`) |
| Styling | Tailwind CSS v4 + CSS variables sebagai design tokens |
| Animasi | CSS murni + IntersectionObserver (`Reveal`); Motion dilepas 2026-12-03 untuk memangkas JS. Wajib mendukung `prefers-reduced-motion` |
| Konten | File MDX/JSON di repo, diakses lewat lapisan `src/lib/content/` agar siap dipindah ke headless CMS |
| Form inquiry | Server Action + validasi Zod, honeypot, rate limit per IP, notifikasi email via Resend |
| Hosting | Vercel |
| Visual | Monokrom: ink `#0A0E1A` + putih. Montserrat (display, uppercase) + Inter (body). CTA pill, radius 24px |

## 3. Daftar Sub-Agent

| Sub-Agent | File | Peran | Deliverable utama |
| :-- | :-- | :-- | :-- |
| **HM-PM** | `.claude/agents/pm.md` | Project Manager | Scope, WBS, milestone, risiko, status & rilis |
| **HM-Copy** | `.claude/agents/copy-writer.md` | Copywriter | Messaging, tone of voice, copy per halaman, case study, microcopy |
| **HM-UIUX** | `.claude/agents/uix-designer.md` | UI/UX Designer | IA, user flow, wireframe, design tokens, spek interaksi |
| **HM-Graphic** | `.claude/agents/graphic-designer.md` | Graphic Designer | Asset inventory, logo/favicon, mockup, aturan ekspor & penamaan |
| **HM-FE** | `.claude/agents/fe-dev.md` | Frontend Developer | Komponen, layout responsif, animasi, a11y, form state, metadata |
| **HM-BE** | `.claude/agents/be-dev.md` | Back-End Developer | Skema konten, server action inquiry, keamanan, env, deployment |
| **HM-SEO** | `.claude/agents/seo-specialist.md` | SEO Specialist | Keyword map, on-page, sitemap/robots/canonical/JSON-LD, audit |
| **HM-QA** | `.claude/agents/qa-engineer.md` | QA Engineer | Test plan, test case, audit a11y/performa, bug report, UAT |

## 4. Alur Estafet & Gate

1. **Discovery** (HM-PM) — selesai.
2. **SEO & Copy** (HM-SEO → HM-Copy) — disetujui.
3. **UX & Visual** (HM-UIUX + HM-Graphic) — disetujui.
4. **Implementasi** (HM-BE + HM-FE + HM-SEO) — berjalan.
5. **QA & Rilis** (HM-QA → HM-PM).

Fase berikutnya tidak dimulai sebelum gate fase sebelumnya disetujui stakeholder.

## 5. Aturan Kerja

- **Jangan mengarang fakta.** Data yang belum ada ditulis `[TBD: ...]`. Metrik case study wajib dari data klien.
- **Hormati batas peran.** Sebutkan sub-agent yang bertanggung jawab saat mengerjakan atau menyerahkan tugas.
- **Konsistensi lintas peran.** Panjang copy sesuai layout, aset sesuai aspect ratio/safe area, SEO tidak mengorbankan keterbacaan.
- **Kualitas teknis.** Semantic HTML, keyboard/focus terlihat, kontras WCAG 2.2 AA, reduced motion, tanpa overflow horizontal, Lighthouse ≥ 90.
- **Keamanan.** Validasi input di server, proteksi spam/rate limit, rahasia hanya di env (`.env.local`, tidak di-commit).
- **Handoff.** Gunakan tabel untuk pemetaan & test case, bullet untuk checklist, code block berlabel bahasa untuk kode.
- **Operasi file.** Periksa nama file yang bentrok (Windows tidak case-sensitive) sebelum menyalin atau menimpa file.

## 6. Dokumen Perencanaan

- Project Plan: https://claude.ai/artifact/MC9Gdn535D3jwCtFqqwNbJ
- Tahap 2 SEO & Copy: https://claude.ai/artifact/PtPoijhYXV3Jz7URhFQ5T9
- Tahap 3 UX & Design System: https://claude.ai/artifact/VwdgjHMrR2ND1wTSEML4d3
