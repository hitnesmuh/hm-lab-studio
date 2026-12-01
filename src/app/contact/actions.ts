"use server";

import { headers } from "next/headers";
import { inquirySchema, type InquiryInput, type InquiryState } from "@/lib/inquiry/schema";
import { isRateLimited } from "@/lib/inquiry/rate-limit";
import { site } from "@/lib/site";

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

async function sendEmail(data: InquiryInput) {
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
    <b>Anggaran:</b> ${escape(data.budget || "-")}</p>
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

  // Waktu isi form minimal 3 detik.
  const startedAt = Number(formData.get("startedAt"));
  if (!startedAt || Date.now() - startedAt < 3000) {
    return { status: "error", message: "Terjadi kesalahan. Coba kirim ulang." };
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (isRateLimited(ip)) {
    return { status: "error", message: "Terlalu banyak percobaan. Coba lagi dalam beberapa menit." };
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
      fieldErrors[key] ??= issue.message;
    }
    return { status: "error", message: "Periksa kembali isian yang ditandai.", fieldErrors, values: raw };
  }

  try {
    await sendEmail(parsed.data);
    return { status: "success" };
  } catch (err) {
    console.error("[inquiry] gagal kirim:", err);
    return {
      status: "error",
      message: `Pesan belum terkirim. Coba lagi, atau email kami di ${site.email}.`,
      values: raw,
    };
  }
}
