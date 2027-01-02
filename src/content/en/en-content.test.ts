import { describe, expect, it } from "vitest";
import { caseStudies } from "@/content/case-studies";
import { generalFaq, servicesFaq } from "@/content/faq";
import { tiers, addOns } from "@/content/pricing";
import { caseStudiesEn } from "./case-studies";
import { generalFaqEn, servicesFaqEn } from "./faq";
import { addOnTextEn, tierTextEn } from "./pricing";
import { getServices } from "@/lib/content";

describe("konten English lengkap", () => {
  it("setiap studi kasus punya judul & industri English", () => {
    for (const c of caseStudies) expect(caseStudiesEn[c.slug], c.slug).toBeDefined();
    expect(Object.keys(caseStudiesEn).length).toBe(caseStudies.length);
  });
  it("FAQ English sama jumlahnya dengan versi Indonesia", () => {
    expect(servicesFaqEn.length).toBe(servicesFaq.length);
    expect(generalFaqEn.length).toBe(generalFaq.length);
  });
  it("setiap tier & add-on kalkulator punya label English", () => {
    for (const [slug, list] of Object.entries(tiers)) for (const t of list) expect(tierTextEn[slug]?.[t.id], `${slug}/${t.id}`).toBeDefined();
    for (const a of addOns) expect(addOnTextEn[a.id], a.id).toBeDefined();
  });
  it("judul SEO layanan English ≤ 60 karakter dengan brand, deskripsi 120–160", () => {
    for (const s of getServices("en")) {
      expect(`${s.seoTitle} — HITS Digital Studio`.length, s.slug).toBeLessThanOrEqual(60);
      expect(s.seoDescription.length, s.slug).toBeGreaterThanOrEqual(120);
      expect(s.seoDescription.length, s.slug).toBeLessThanOrEqual(160);
    }
  });
});
