import { track } from "@vercel/analytics";

type Props = Record<string, string | number | boolean | null>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Catat event konversi ke Vercel Analytics (aktif di paket Pro) dan Google Analytics 4
 * (aktif bila NEXT_PUBLIC_GA_ID di-set). Aman dipanggil kapan saja: tanpa keduanya = no-op.
 */
export function trackEvent(name: string, props: Props = {}) {
  try {
    track(name, props);
    window.gtag?.("event", name.toLowerCase().replace(/\s+/g, "_"), props);
  } catch {
    // Analitik tidak boleh mengganggu pengguna.
  }
}

/** Tentukan event dari link yang diklik: CTA ke /contact, WhatsApp, email, atau telepon. */
export function eventForHref(href: string): string | null {
  if (href.includes("wa.me/")) return "WhatsApp Click";
  if (href.startsWith("mailto:")) return "Email Click";
  if (href.startsWith("tel:")) return "Phone Click";
  if (href === "/contact" || href.startsWith("/contact?") || href.startsWith("/contact#")) return "CTA Click";
  return null;
}
