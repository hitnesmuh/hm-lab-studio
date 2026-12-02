export type ServiceSlug =
  | "ui-ux-design"
  | "website-development"
  | "web-app-development"
  | "mobile-development";

export interface Service {
  slug: ServiceSlug;
  name: string;
  shortName: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  problem: string;
  scope: string[];
  deliverables: string[];
}

export const projectCategories = [
  "Profil Perusahaan",
  "E-Commerce",
  "Sistem Manajemen Pembelajaran",
  "Informasi Sistem",
  "Aplikasi Situs Web",
  "Aplikasi Seluler",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  /** Kategori proyek (filter di halaman Karya, label di kartu). */
  categories: ProjectCategory[];
  industry: string;
  year: string;
  services: ServiceSlug[];
  summary: string;
  challenge: string;
  approach: string;
  solution: string;
  features?: string[];
  deliverables?: string[];
  results: { label: string; value: string }[];
  stack: string[];
  /** Path gambar di /public. */
  cover?: string;
}
