import { describe, expect, it } from "vitest";
import { testimonials } from "@/content/testimonials";
import { getCaseStudy } from "@/lib/content";
import { getApprovedTestimonials } from "./testimonials";

describe("testimonials", () => {
  it("merujuk studi kasus yang ada, dengan nama klien yang sama", () => {
    for (const t of testimonials) {
      const cs = getCaseStudy(t.caseStudy);
      expect(cs, t.caseStudy).toBeDefined();
      expect(cs?.client, t.caseStudy).toBe(t.client);
    }
  });

  it("draf (tanpa tanggal persetujuan yang valid) tidak pernah tampil", () => {
    const base = { client: "X", caseStudy: "x", quote: "Q" };
    const list = [base, { ...base, approved: "" }, { ...base, approved: "segera" }, { ...base, approved: "2027-01-01" }];
    expect(getApprovedTestimonials(list)).toHaveLength(1);
  });

  it("testimoni yang tampil memakai tanggal valid dan tanpa placeholder", () => {
    for (const t of getApprovedTestimonials()) {
      expect(t.approved).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(t.quote).not.toMatch(/TBD/i);
    }
  });
});

describe("getTestimonialFor", () => {
  it("hanya mengembalikan testimoni yang disetujui untuk studi kasus yang sama", async () => {
    const { getTestimonialFor } = await import("./testimonials");
    const list = [
      { client: "X", caseStudy: "a", quote: "Q", approved: "2027-01-01" },
      { client: "X", caseStudy: "b", quote: "Q" },
    ];
    expect(getTestimonialFor("a", list)?.caseStudy).toBe("a");
    expect(getTestimonialFor("b", list)).toBeUndefined();
    expect(getTestimonialFor("c", list)).toBeUndefined();
  });
});
