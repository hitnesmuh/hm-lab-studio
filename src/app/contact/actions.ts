"use server";

import { headers } from "next/headers";
import { inquirySchema, type InquiryInput, type InquiryState } from "@/lib/inquiry/schema";
import { isRateLimited } from "@/lib/inquiry/rate-limit";
import { site } from "@/lib/site";

type Lang = "id" | "en";

/** Pesan untuk pengirim sesuai bahasa form. Pesan validasi Zod (Indonesia) diganti per field untuk English. */
const messages = {
  id: {
    retry: "Terjadi kesalahan. Coba kirim ulang.",
    rateLimited: "Terlalu banyak percobaan. Coba lagi dalam beberapa menit.",
    invalid: "Periksa kembali isian yang ditandai.",
    failed: `Pesan belum terkirim. Coba lagi, atau email kami di ${site.email}.`,
    fields: {} as Record<string, string>,
  },
  en: {
    retry: "Something went wrong. Please try again.",
    rateLimited: "Too many attempts. Please try again in a few minutes.",
    invalid: "Please check the highlighted fields.",
    failed: `Your message was not sent. Please try again, or email us at ${site.email}.`,
    fields: {
      name: "Please enter your name.",
      email: "Please enter a valid email address.",
      company: "Company name is too long.",
      services: "Choose at least one service.",
      budget: "Choose a budget range from the list.",
      message: "Your message must be at least 20 characters.",
    } as Record<string, string>,
  },
} satisfies Record<Lang, unknown>;

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

async function sendEmail(data: InquiryInput, lang: Lang) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.INQUIRY_TO_EMAIL;
  const from = process.env.INQUIRY_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[inquiry] env email belum diatur, payload:", data);
      return;
    }
    throw new Error("Email env missing");
  }
  const html = `
    <h2>Inquiry baru — ${escape(site.name)}</h2>
    <p><b>Nama:</b> ${escape(data.name)}<br/>
    <b>Email:</b> ${escape(data.email)}<br/>
    <b>Perusahaan:</b> ${escape(data.company || "-")}<br/>
    <b>Layanan:</b> ${escape(data.services.join(", "))}<br/>
    <b>Anggaran:</b> ${escape(data.budget || "-")}<br/>
    <b>Bahasa form:</b> ${lang === "en" ? "English" : "Indonesia"}</p>
    <p>${escape(data.message).replace(/\n/g, "<br/>")}</p>`;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to, reply_to: data.email, subject: `Inquiry: ${data.name}`, html }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}`);
}

export async function submitInquiry(_prev: InquiryState, formData: FormData): Promise<InquiryState> {
  // Honeypot: bot mengisi field tersembunyi. Balas "sukses" agar bot tidak mencoba lagi.
  if (formData.get("website")) return { status: "success" };
  const lang: Lang = formData.get("locale") === "en" ? "en" : "id";
  const m = messages[lang];

  // Waktu isi form minimal 3 detik.
  const startedAt = Number(formData.get("startedAt"));
  if (!startedAt || Date.now() - startedAt < 3000) {
    return { status: "error", message: m.retry };
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (isRateLimited(ip)) {
    return { status: "error", message: m.rateLimited };
  }

  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    company: String(formData.get("company") ?? ""),
    services: formData.getAll("services").map(String),
    budget: String(formData.get("budget") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  const parsed = inquirySchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0]);
      fieldErrors[key] ??= m.fields[key] ?? issue.message;
    }
    return { status: "error", message: m.invalid, fieldErrors, values: raw };
  }

  try {
    await sendEmail(parsed.data, lang);
    return { status: "success" };
  } catch (err) {
    console.error("[inquiry] gagal kirim:", err);
    return {
      status: "error",
      message: m.failed,
      values: raw,
    };
  }
}
