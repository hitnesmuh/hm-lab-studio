import { describe, expect, it } from "vitest";
import { budgetBucket, computeEstimate, contactHref, formatPrice, formatWeeks } from "./estimate";

describe("computeEstimate", () => {
  it("null bila belum ada layanan", () => {
    expect(computeEstimate({ services: {}, addOns: [], rush: false })).toBeNull();
  });

  it("memakai harga & durasi tier", () => {
    const e = computeEstimate({ services: { "website-development": "company-profile" }, addOns: [], rush: false });
    expect(e).toEqual({ price: [10, 20], weeks: [4, 6] });
  });

  it("menjumlah layanan dan menambah minggu koordinasi", () => {
    const e = computeEstimate({
      services: { "ui-ux-design": "menengah", "mobile-development": "mvp" },
      addOns: [],
      rush: false,
    });
    expect(e).toEqual({ price: [52, 105], weeks: [10, 14] });
  });

  it("add-on tetap dan persentase hanya untuk layanan terkait", () => {
    const e = computeEstimate({
      services: { "ui-ux-design": "dasar", "website-development": "landing" },
      addOns: ["multi-bahasa", "copywriting"],
      rush: false,
    });
    // 5–10 + 4–8 + copywriting 2–5 + 15% dari website 0,6–1,2
    expect(e?.price).toEqual([11.5, 24]);
  });

  it("mengabaikan add-on yang layanannya tidak dipilih", () => {
    const e = computeEstimate({ services: { "ui-ux-design": "dasar" }, addOns: ["pembayaran"], rush: false });
    expect(e?.price).toEqual([5, 10]);
  });

  it("timeline cepat: biaya naik, durasi turun", () => {
    const e = computeEstimate({ services: { "web-app-development": "mvp" }, addOns: [], rush: true });
    expect(e).toEqual({ price: [39, 78], weeks: [5, 8] });
  });
});

describe("format & link", () => {
  it("format Rupiah dan minggu", () => {
    expect(formatPrice([11.5, 24])).toBe("Rp11,5–24 juta");
    expect(formatWeeks([4, 6])).toBe("4–6 minggu");
  });

  it("kisaran anggaran dari nilai tengah", () => {
    expect(budgetBucket([4, 8])).toBe("<10 juta");
    expect(budgetBucket([10, 20])).toBe("Rp10–50 juta");
    expect(budgetBucket([40, 80])).toBe("> Rp50 juta");
  });

  it("link kontak membawa layanan, anggaran, dan ringkasan", () => {
    const input = { services: { "website-development": "landing" }, addOns: [], rush: false };
    const href = contactHref(input, { price: [4, 8], weeks: [2, 3] }, "Halo");
    const url = new URL(href, "https://x.test");
    expect(url.pathname).toBe("/contact");
    expect(url.searchParams.get("layanan")).toBe("website-development");
    expect(url.searchParams.get("anggaran")).toBe("<10 juta");
    expect(url.searchParams.get("pesan")).toBe("Halo");
    expect(url.hash).toBe("#form-inquiry");
  });
});

describe("format English", () => {
  it("menulis harga dalam IDR million dan durasi dalam weeks", async () => {
    const { formatPrice, formatWeeks, contactHref } = await import("./estimate");
    expect(formatPrice([11.5, 24], "en")).toBe("IDR 11.5–24 million");
    expect(formatWeeks([4, 6], "en")).toBe("4–6 weeks");
    expect(formatWeeks([1, 1], "en")).toBe("1 week");
    const href = contactHref({ services: { "ui-ux-design": "dasar" }, addOns: [], rush: false }, { price: [5, 10], weeks: [2, 3] }, "x", "en");
    expect(href.startsWith("/en/contact?")).toBe(true);
    expect(href.endsWith("#form-inquiry")).toBe(true);
  });
});
