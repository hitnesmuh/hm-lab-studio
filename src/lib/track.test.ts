import { describe, expect, it } from "vitest";
import { eventForHref } from "./track";

describe("eventForHref", () => {
  it("mengenali link konversi", () => {
    expect(eventForHref("/contact")).toBe("CTA Click");
    expect(eventForHref("/contact?layanan=ui-ux-design#form-inquiry")).toBe("CTA Click");
    expect(eventForHref("https://wa.me/6285111587733?text=Halo")).toBe("WhatsApp Click");
    expect(eventForHref("mailto:a@b.c")).toBe("Email Click");
  });
  it("mengabaikan link biasa", () => {
    expect(eventForHref("/works")).toBeNull();
    expect(eventForHref("/contactless")).toBeNull();
    expect(eventForHref("#form-inquiry")).toBeNull();
  });
});
