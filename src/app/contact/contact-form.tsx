"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitInquiry } from "./actions";
import { budgetOptions } from "@/lib/inquiry/options";
import type { InquiryState } from "@/lib/inquiry/schema";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/track";
import type { Locale } from "@/i18n/config";
import { budgetLabel, ui } from "@/i18n/ui";

const serviceLabels = [
  { value: "ui-ux-design", label: "UI/UX Design" },
  { value: "website-development", label: "Website Development" },
  { value: "web-app-development", label: "Web App Development" },
  { value: "mobile-development", label: "Mobile Development" },
];

// Gaya Figma: kotak field + input bergaris bawah.
const box = "flex flex-col gap-4 rounded-[20px] bg-bg p-6 focus-within:outline focus-within:outline-2 focus-within:outline-ink";
const label = "text-base font-semibold md:text-lg";
const field =
  "w-full border-b border-muted bg-transparent pb-2 text-sm font-medium outline-none placeholder:text-muted aria-[invalid=true]:border-danger";

export function ContactForm({ locale = "id" }: { locale?: Locale }) {
  const t = ui[locale].form;
  const [state, action, pending] = useActionState<InquiryState, FormData>(submitInquiry, { status: "idle" });
  const startedRef = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const mountedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);

  // Datang dari CTA studi kasus/layanan (?layanan=a,b) atau kalkulator /estimasi (+ ?anggaran=&pesan=): isi field terkait.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const wanted = params.get("layanan")?.split(",") ?? [];
    const form = formRef.current;
    form?.querySelectorAll<HTMLInputElement>('input[name="services"]').forEach((el) => {
      if (wanted.includes(el.value)) el.checked = true;
    });
    const budget = params.get("anggaran");
    const select = form?.querySelector<HTMLSelectElement>('select[name="budget"]');
    if (select && budget && (budgetOptions as readonly string[]).includes(budget)) select.value = budget;
    const message = params.get("pesan");
    const textarea = form?.querySelector<HTMLTextAreaElement>('textarea[name="message"]');
    if (textarea && message && !textarea.value) textarea.value = message.slice(0, 2000);
  }, []);

  useEffect(() => {
    if (state.status === "success") trackEvent("Inquiry Submitted", { page: locale === "en" ? "/en/contact" : "/contact" });
  }, [state.status, locale]);

  // React mereset form setelah submit, jadi waktu mulai diisi ulang setiap state berubah.
  useEffect(() => {
    if (!mountedAt.current) mountedAt.current = Date.now();
    if (startedRef.current) startedRef.current.value = String(mountedAt.current);
    if (state.status !== "idle") statusRef.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-[var(--radius-card)] bg-surface p-8 outline-none">
        <h2 className="display text-2xl font-bold">{t.thanksTitle}</h2>
        <p className="mt-3 text-muted">{t.thanksBody}</p>
      </div>
    );
  }

  const err = state.status === "error" ? state.fieldErrors ?? {} : {};
  const v = state.status === "error" ? state.values ?? {} : {};
  const val = (k: string) => (typeof v[k] === "string" ? (v[k] as string) : undefined);
  const picked = Array.isArray(v.services) ? v.services : [];

  return (
    <form ref={formRef} action={action} noValidate className="space-y-5 md:space-y-10">
      {state.status === "error" && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="rounded-xl border border-danger p-4 text-sm text-danger outline-none">
          {state.message}
        </div>
      )}

      <input ref={startedRef} type="hidden" name="startedAt" defaultValue="" />
      <input type="hidden" name="locale" value={locale} />
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 md:grid-cols-2 md:gap-10">
        <div className={box}>
          <label htmlFor="name" className={label}>{t.name}</label>
          <input id="name" name="name" required autoComplete="name" placeholder={t.namePh}
            defaultValue={val("name")} aria-invalid={!!err.name} aria-describedby={err.name ? "name-err" : undefined} className={field} />
          {err.name && <p id="name-err" className="mt-1 text-sm text-danger">{err.name}</p>}
        </div>
        <div className={box}>
          <label htmlFor="email" className={label}>{t.email}</label>
          <input id="email" name="email" type="email" required autoComplete="email" placeholder={t.emailPh}
            defaultValue={val("email")} aria-invalid={!!err.email} aria-describedby={err.email ? "email-err" : undefined} className={field} />
          {err.email && <p id="email-err" className="mt-1 text-sm text-danger">{err.email}</p>}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 md:gap-10">
        <div className={box}>
          <label htmlFor="company" className={label}>{t.company}</label>
          <input id="company" name="company" autoComplete="organization" placeholder={t.optional} defaultValue={val("company")} className={field} />
        </div>
        <div className={box}>
          <label htmlFor="budget" className={label}>{t.budget}</label>
          <select id="budget" name="budget" defaultValue={val("budget") ?? ""} className={field}>
            <option value="">{t.budgetPick}</option>
            {budgetOptions.map((b) => (
              <option key={b} value={b}>{budgetLabel(locale, b)}</option>
            ))}
          </select>
        </div>
      </div>

      <fieldset className={box} aria-describedby={err.services ? "services-err" : undefined}>
        <legend className={`${label} float-left w-full`}>{t.services}</legend>
        <div className="flex flex-wrap gap-3">
          {serviceLabels.map((s) => (
            <label key={s.value} className="flex cursor-pointer items-center gap-2 rounded-full border border-line px-4 py-2 text-sm has-[:checked]:bg-ink has-[:checked]:text-on-ink has-[:focus-visible]:outline has-[:focus-visible]:outline-2">
              <input type="checkbox" name="services" value={s.value} defaultChecked={picked.includes(s.value)} className="sr-only" />
              {s.label}
            </label>
          ))}
        </div>
        {err.services && <p id="services-err" className="mt-1 text-sm text-danger">{err.services}</p>}
      </fieldset>

      <div className={box}>
        <label htmlFor="message" className={label}>{t.message}</label>
        <textarea id="message" name="message" required rows={7} placeholder={t.messagePh}
          defaultValue={val("message")} aria-invalid={!!err.message} aria-describedby={err.message ? "message-err" : undefined} className={field} />
        {err.message && <p id="message-err" className="mt-1 text-sm text-danger">{err.message}</p>}
      </div>

      <p className="text-xs text-muted">{t.privacy}</p>

      <Button type="submit" size="lg" disabled={pending} aria-busy={pending}>
        {pending ? t.sending : t.submit}
      </Button>
    </form>
  );
}
