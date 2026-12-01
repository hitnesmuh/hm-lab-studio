"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitInquiry } from "./actions";
import { budgetOptions, type InquiryState } from "@/lib/inquiry/schema";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

const serviceLabels = [
  { value: "ui-ux-design", label: "UI/UX Design" },
  { value: "website-development", label: "Website Development" },
  { value: "web-app-development", label: "Web App Development" },
  { value: "mobile-development", label: "Mobile Development" },
];

const field =
  "mt-2 w-full rounded-xl border border-line bg-bg px-4 py-3 text-base outline-none focus-visible:border-ink aria-[invalid=true]:border-danger";

export function ContactForm() {
  const [state, action, pending] = useActionState<InquiryState, FormData>(submitInquiry, { status: "idle" });
  const startedRef = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const mountedAt = useRef(0);

  // React mereset form setelah submit, jadi waktu mulai diisi ulang setiap state berubah.
  useEffect(() => {
    if (!mountedAt.current) mountedAt.current = Date.now();
    if (startedRef.current) startedRef.current.value = String(mountedAt.current);
    if (state.status !== "idle") statusRef.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-[var(--radius-card)] bg-surface p-8 outline-none">
        <h2 className="display text-2xl font-bold">Terima kasih!</h2>
        <p className="mt-3 text-muted">
          Pesan Anda sudah kami terima. Kami akan membalas dalam {site.replyTime}.
        </p>
      </div>
    );
  }

  const err = state.status === "error" ? state.fieldErrors ?? {} : {};
  const v = state.status === "error" ? state.values ?? {} : {};
  const val = (k: string) => (typeof v[k] === "string" ? (v[k] as string) : undefined);
  const picked = Array.isArray(v.services) ? v.services : [];

  return (
    <form action={action} noValidate className="space-y-6">
      {state.status === "error" && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="rounded-xl border border-danger p-4 text-sm text-danger outline-none">
          {state.message}
        </div>
      )}

      <input ref={startedRef} type="hidden" name="startedAt" defaultValue="" />
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium">Nama lengkap*</label>
          <input id="name" name="name" required autoComplete="name" placeholder="Contoh: Budi Santoso"
            defaultValue={val("name")} aria-invalid={!!err.name} aria-describedby={err.name ? "name-err" : undefined} className={field} />
          {err.name && <p id="name-err" className="mt-1 text-sm text-danger">{err.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium">Email kerja*</label>
          <input id="email" name="email" type="email" required autoComplete="email" placeholder="nama@perusahaan.com"
            defaultValue={val("email")} aria-invalid={!!err.email} aria-describedby={err.email ? "email-err" : undefined} className={field} />
          {err.email && <p id="email-err" className="mt-1 text-sm text-danger">{err.email}</p>}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="company" className="text-sm font-medium">Perusahaan</label>
          <input id="company" name="company" autoComplete="organization" placeholder="Opsional" defaultValue={val("company")} className={field} />
        </div>
        <div>
          <label htmlFor="budget" className="text-sm font-medium">Perkiraan anggaran</label>
          <select id="budget" name="budget" defaultValue={val("budget") ?? ""} className={field}>
            <option value="">Pilih kisaran</option>
            {budgetOptions.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>
      </div>

      <fieldset aria-describedby={err.services ? "services-err" : undefined}>
        <legend className="text-sm font-medium">Layanan yang dibutuhkan*</legend>
        <div className="mt-3 flex flex-wrap gap-3">
          {serviceLabels.map((s) => (
            <label key={s.value} className="flex cursor-pointer items-center gap-2 rounded-full border border-line px-4 py-2 text-sm has-[:checked]:bg-ink has-[:checked]:text-on-ink has-[:focus-visible]:outline has-[:focus-visible]:outline-2">
              <input type="checkbox" name="services" value={s.value} defaultChecked={picked.includes(s.value)} className="sr-only" />
              {s.label}
            </label>
          ))}
        </div>
        {err.services && <p id="services-err" className="mt-1 text-sm text-danger">{err.services}</p>}
      </fieldset>

      <div>
        <label htmlFor="message" className="text-sm font-medium">Ceritakan proyek Anda*</label>
        <textarea id="message" name="message" required rows={6} placeholder="Tujuan, target pengguna, dan tenggat waktu"
          defaultValue={val("message")} aria-invalid={!!err.message} aria-describedby={err.message ? "message-err" : undefined} className={field} />
        {err.message && <p id="message-err" className="mt-1 text-sm text-danger">{err.message}</p>}
      </div>

      <p className="text-xs text-muted">Data Anda hanya dipakai untuk membalas inquiry ini.</p>

      <Button type="submit" disabled={pending} aria-busy={pending}>
        {pending ? "Mengirim…" : "Kirim Inquiry"}
      </Button>
    </form>
  );
}
