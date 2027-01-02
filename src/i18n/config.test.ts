import { describe, expect, it } from "vitest";
import { hasEnglish, localeFromPath, lp, stripLocale, switchPath } from "./config";
import { isActivePath } from "@/lib/nav";

describe("i18n config", () => {
  it("membaca bahasa dari path", () => {
    expect(localeFromPath("/")).toBe("id");
    expect(localeFromPath("/en")).toBe("en");
    expect(localeFromPath("/en/about")).toBe("en");
    expect(localeFromPath("/engineering")).toBe("id");
    expect(stripLocale("/en")).toBe("/");
    expect(stripLocale("/en/services/ui-ux-design")).toBe("/services/ui-ux-design");
  });

  it("lp: hanya menambah /en untuk halaman yang sudah diterjemahkan", () => {
    expect(lp("id", "/about")).toBe("/about");
    expect(lp("en", "/")).toBe("/en");
    expect(lp("en", "/about")).toBe("/en/about");
    expect(lp("en", "/services/website-development")).toBe("/en/services/website-development");
    expect(lp("en", "/contact?layanan=a&anggaran=b#form-inquiry")).toBe("/en/contact?layanan=a&anggaran=b#form-inquiry");
    expect(lp("en", "#nilai")).toBe("#nilai");
    // Belum ada versi English: tetap ke halaman Indonesia, tidak pernah 404.
    expect(lp("en", "/bandung")).toBe("/bandung");
    expect(hasEnglish("/bandung")).toBe(false);
    // Tahap 2: detail studi kasus & Insight punya versi English.
    expect(lp("en", "/works/kasir-tantri")).toBe("/en/works/kasir-tantri");
    expect(lp("en", "/insights")).toBe("/en/insights");
    expect(lp("en", "/insights/website-vs-web-app")).toBe("/en/insights/website-vs-web-app");
    expect(lp("en", "/industri/kesehatan")).toBe("/en/industri/kesehatan");
  });

  it("switchPath: ke halaman yang sama bila ada, selain itu beranda bahasa tujuan", () => {
    expect(switchPath("/about", "en")).toBe("/en/about");
    expect(switchPath("/en/about", "id")).toBe("/about");
    expect(switchPath("/en", "id")).toBe("/");
    expect(switchPath("/insights/biaya-membuat-website-dan-aplikasi", "en")).toBe("/en/insights/biaya-membuat-website-dan-aplikasi");
    expect(switchPath("/bandung", "en")).toBe("/en");
  });

  it("menu beranda /en tidak aktif di halaman English lain", () => {
    expect(isActivePath("/en/about", "/en")).toBe(false);
    expect(isActivePath("/en", "/en")).toBe(true);
    expect(isActivePath("/en/services/ui-ux-design", "/en/services")).toBe(true);
  });
});
