/**
 * Label English untuk kalkulator estimasi. Angka harga tetap hanya di src/content/pricing.ts;
 * file ini berisi teks, dengan kunci id tier/add-on yang sama.
 */
export const tierTextEn: Record<string, Record<string, { label: string; hint: string }>> = {
  "ui-ux-design": {
    dasar: { label: "Basic", hint: "Up to 10 screens, one main flow" },
    menengah: { label: "Standard", hint: "10–30 screens, interactive prototype" },
    kompleks: { label: "Complex", hint: "30+ screens, user research & design system" },
  },
  "website-development": {
    landing: { label: "Landing page", hint: "1–3 pages, conversion-focused" },
    "company-profile": { label: "Company profile", hint: "5–12 pages + CMS" },
    kompleks: { label: "Complex", hint: "Many pages, blog, system integrations" },
  },
  "web-app-development": {
    mvp: { label: "MVP", hint: "Simple dashboard, 1–2 user roles" },
    menengah: { label: "Standard", hint: "Multiple roles, reports, API integrations" },
    enterprise: { label: "Enterprise", hint: "Large system, complex business flows" },
  },
  "mobile-development": {
    mvp: { label: "MVP", hint: "One platform or core features only" },
    menengah: { label: "Standard", hint: "Android & iOS, backend & notifications" },
    kompleks: { label: "Complex", hint: "Real-time, payments, many integrations" },
  },
};

export const addOnTextEn: Record<string, string> = {
  copywriting: "Content writing (copywriting)",
  "multi-bahasa": "Multi-language",
  pembayaran: "Payment gateway integration",
  integrasi: "Third-party API / system integration",
  maintenance: "3 months of post-launch maintenance",
};
