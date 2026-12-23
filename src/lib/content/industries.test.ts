import { describe, expect, it } from "vitest";
import { getCaseStudy, getService } from "@/lib/content";
import { getIndustries } from "./industries";
import { site } from "@/lib/site";

describe("industries", () => {
  it("hanya merujuk studi kasus dan layanan yang ada", () => {
    for (const ind of getIndustries()) {
      for (const s of ind.caseStudies) expect(getCaseStudy(s), `${ind.slug} → ${s}`).toBeDefined();
      for (const sol of ind.solutions) expect(getService(sol.service), sol.service).toBeDefined();
    }
  });
  it("judul ≤ 60 karakter dan deskripsi 120–160 karakter", () => {
    for (const ind of getIndustries()) {
      expect(ind.seoTitle.length, ind.slug).toBeLessThanOrEqual(60);
      expect(ind.seoDescription.length, ind.slug).toBeGreaterThanOrEqual(120);
      expect(ind.seoDescription.length, ind.slug).toBeLessThanOrEqual(160);
    }
    expect(site.name).toBeTruthy();
  });
});
