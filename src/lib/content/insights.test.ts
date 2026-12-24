import { describe, expect, it } from "vitest";
import { getCaseStudy, getService } from "@/lib/content";
import { getInsight, getInsights, readingMinutes } from "./insights";
import { site } from "@/lib/site";

describe("insights", () => {
  it("slug unik dan hanya merujuk studi kasus serta layanan yang ada", () => {
    const slugs = getInsights().map((a) => a.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const a of getInsights()) {
      for (const s of a.caseStudies) expect(getCaseStudy(s), `${a.slug} → ${s}`).toBeDefined();
      for (const s of a.services) expect(getService(s), `${a.slug} → ${s}`).toBeDefined();
      expect(getInsight(a.slug)).toBe(a);
    }
  });
  it("judul (dengan brand bila muat) ≤ 60 karakter, deskripsi 120–160 karakter", () => {
    for (const a of getInsights()) {
      expect((a.seoTitle ?? a.title).length, a.slug).toBeLessThanOrEqual(60);
      expect(a.description.length, a.slug).toBeGreaterThanOrEqual(120);
      expect(a.description.length, a.slug).toBeLessThanOrEqual(160);
      expect(a.published).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(readingMinutes(a)).toBeGreaterThanOrEqual(2);
    }
    expect(site.name).toBeTruthy();
  });
});
