// Konstanta form tanpa dependensi Zod: aman diimpor komponen client
// (Zod tidak ikut ke bundle browser dan tidak memicu pelanggaran CSP 'eval').
export const serviceOptions = [
  "ui-ux-design",
  "website-development",
  "web-app-development",
  "mobile-development",
] as const;

export const budgetOptions = ["<10 juta", "Rp10–50 juta", "> Rp50 juta", "Custom"] as const;
