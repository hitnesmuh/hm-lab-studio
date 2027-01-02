import { describe, expect, it } from "vitest";
import { caseStudies } from "@/content/case-studies";
import { generalFaq, servicesFaq } from "@/content/faq";
import { tiers, addOns } from "@/content/pricing";
import { caseStudyGalleries } from "@/content/case-study-galleries";
import { caseStudiesEn } from "./case-studies";
import { galleryAltsEn } from "./case-study-galleries";
import { generalFaqEn, servicesFaqEn } from "./faq";
import { addOnTextEn, tierTextEn } from "./pricing";
import { getServices } from "@/lib/content";
import { getIndustries } from "@/lib/content/industries";
import { industriesEn } from "./industries";

describe("konten English lengkap", () => {
  it("setiap studi kasus punya terjemahan lengkap dengan jumlah butir yang sama", () => {
    for (const c of caseStudies) {
      const e = caseStudiesEn[c.slug];
      expect(e, c.slug).toBeDefined();
      expect(e.results.length, c.slug).toBe(c.results.length);
      expect(e.features?.length, c.slug).toBe(c.features?.length);
      expect(e.deliverables?.length, c.slug).toBe(c.deliverables?.length);
    }
    expect(Object.keys(caseStudiesEn).length).toBe(caseStudies.length);
  });
  it("setiap gambar galeri punya alt English", () => {
    for (const [slug, list] of Object.entries(caseStudyGalleries)) expect(galleryAltsEn[slug]?.length, slug).toBe(list.length);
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
  it("setiap halaman industri punya terjemahan; judul ≤ 60 karakter, deskripsi 120–160", () => {
    for (const i of getIndustries("id")) {
      const e = industriesEn[i.slug];
      expect(e, i.slug).toBeDefined();
      expect(e.needs.length, i.slug).toBe(i.needs.length);
      expect(e.solutions.length, i.slug).toBe(i.solutions.length);
    }
    for (const i of getIndustries("en")) {
      expect(i.seoTitle.length, i.slug).toBeLessThanOrEqual(60);
      expect(i.seoDescription.length, i.slug).toBeGreaterThanOrEqual(120);
      expect(i.seoDescription.length, i.slug).toBeLessThanOrEqual(160);
    }
  });
});
