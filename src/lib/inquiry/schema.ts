import { z } from "zod";

export const serviceOptions = [
  "ui-ux-design",
  "website-development",
  "web-app-development",
  "mobile-development",
] as const;

export const budgetOptions = ["<10 juta", "Rp10–50 juta", "> Rp50 juta", "Custom"] as const;

export const inquirySchema = z.object({
  name: z.string().trim().min(1, "Nama wajib diisi.").max(100),
  email: z.string().trim().email("Masukkan email yang valid.").max(200),
  company: z.string().trim().max(150).optional().default(""),
  services: z.array(z.enum(serviceOptions)).min(1, "Pilih minimal satu layanan."),
  budget: z.union([z.literal(""), z.enum(budgetOptions)]).optional().default(""),
  message: z.string().trim().min(20, "Pesan minimal 20 karakter.").max(5000),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

export type InquiryState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: string; fieldErrors?: Partial<Record<keyof InquiryInput, string>>; values?: Record<string, string | string[]> };
