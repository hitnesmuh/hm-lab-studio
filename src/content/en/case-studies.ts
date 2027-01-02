import type { CaseStudy } from "@/lib/content/types";
import { part1 } from "./case-studies-1";
import { part2 } from "./case-studies-2";
import { part3 } from "./case-studies-3";
import { part4 } from "./case-studies-4";

/**
 * Terjemahan English studi kasus (tahap 2 multi-bahasa): semua teks yang tampil di halaman detail.
 * Slug, kategori, tahun, layanan, stack, dan cover tetap dari data Indonesia.
 * Nama klien hanya ditulis bila berbeda (mis. "Klien Pribadi" → "Private Client").
 * Nama produk/brand (Piggy Money Manager, PeduliLingkungan, dst.) tidak diterjemahkan.
 */
export type CaseStudyEn = Pick<CaseStudy, "title" | "industry" | "summary" | "challenge" | "approach" | "solution" | "results"> &
  Partial<Pick<CaseStudy, "client" | "features" | "deliverables">>;

export const caseStudiesEn: Record<string, CaseStudyEn> = { ...part1, ...part2, ...part3, ...part4 };
