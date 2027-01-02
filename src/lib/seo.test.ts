import { describe, expect, it } from "vitest";
import { getCaseStudies, getServices } from "@/lib/content";
import { caseStudyDescription, caseStudyTitle, caseStudySchema, organizationSchema, TITLE_MAX } from "./seo";

const BRAND = " — HITS Digital Studio";
const fullTitle = (t: ReturnType<typeof caseStudyTitle>) =>
  typeof t === "string" ? t + BRAND : t && typeof t === "object" && "absolute" in t ? t.absolute : "";

describe.each(["id", "en"] as const)("SEO studi kasus (%s)", (locale) => {
  const studies = getCaseStudies(locale);

  it("judul ≤ 60 karakter dan unik", () => {
    const titles = studies.map((c) => fullTitle(caseStudyTitle(c, locale)));
    titles.forEach((t) => expect(t.length, t).toBeLessThanOrEqual(TITLE_MAX));
    expect(new Set(titles).size).toBe(titles.length);
  });

  it("deskripsi 120–160 karakter dan unik", () => {
    const descs = studies.map((c) => caseStudyDescription(c, locale));
    descs.forEach((d) => {
      expect(d.length, d).toBeGreaterThanOrEqual(120);
      expect(d.length, d).toBeLessThanOrEqual(160);
    });
    expect(new Set(descs).size).toBe(descs.length);
  });

  it("JSON-LD merujuk @id organisasi dan bisa diserialisasi", () => {
    const org = organizationSchema(getServices());
    studies.forEach((c) => {
      const ld = caseStudySchema(c, locale);
      expect(ld.creator["@id"]).toBe(org["@id"]);
      expect(() => JSON.parse(JSON.stringify(ld))).not.toThrow();
    });
  });
});
