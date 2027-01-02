"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { ButtonLink } from "@/components/ui/button";
import { isActivePath } from "@/lib/nav";
import { site } from "@/lib/site";
import { localeFromPath, lp } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { LanguageSwitch } from "./language-switch";

/** Ikon garis 24px; `filled` dipakai untuk tab aktif (seperti aplikasi mobile). */
function Icon({ children, filled = false, className = "size-6" }: { children: ReactNode; filled?: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const tabs = [
  { href: "/", key: "home", icon: <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1Z" /> },
  {
    href: "/services",
    key: "services",
    icon: (
      <>
        <rect x="4" y="4" width="7" height="7" rx="2" />
        <rect x="13" y="4" width="7" height="7" rx="2" />
        <rect x="4" y="13" width="7" height="7" rx="2" />
        <rect x="13" y="13" width="7" height="7" rx="2" />
      </>
    ),
  },
  {
    href: "/works",
    key: "works",
    icon: (
      <>
        <rect x="3.5" y="4.5" width="17" height="15" rx="3" />
        <path d="m3.5 16 5-4.5 4 3.5 3-2.5 5 4" fill="none" />
        <circle cx="15.5" cy="9" r="1.5" />
      </>
    ),
  },
] as const;

/** Halaman yang tidak punya tab sendiri: ditaruh di lembar "Lainnya". `idOnly` = belum ada versi English. */
const more = [
  { href: "/about", key: "about" },
  { href: "/insights", key: "insights", idOnly: true },
  { href: "/faq", key: "faq" },
  { href: "/contact", key: "contact" },
  { href: "/bandung", key: "bandung", idOnly: true },
] as const;

const tabClass =
  "flex h-full flex-1 flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors active:scale-95 motion-reduce:active:scale-100";

/**
 * Navigasi bawah untuk layar < lg, gaya tab bar aplikasi (Instagram dkk).
 * Lembar "Lainnya" memakai <dialog> bawaan: fokus terkunci, Escape menutup, latar inert.
 */
export function TabBar() {
  const pathname = usePathname() ?? "/";
  const locale = localeFromPath(pathname);
  const t = ui[locale].tabbar;
  const moreItems = more.filter((m) => locale === "id" || !("idOnly" in m)).map((m) => ({ href: lp(locale, m.href), label: t[m.key] }));
  const sheet = useRef<HTMLDialogElement>(null);
  const close = () => sheet.current?.close();

  // Pindah halaman (termasuk tombol back) selalu menutup lembar.
  useEffect(() => close(), [pathname]);

  const moreActive = moreItems.some((m) => isActivePath(pathname, m.href));
  const estimasiHref = lp(locale, "/estimasi");
  const estimasiActive = isActivePath(pathname, estimasiHref);

  const tab = (tb: (typeof tabs)[number]) => {
    const href = lp(locale, tb.href);
    const active = isActivePath(pathname, href);
    return (
      <li key={tb.href} className="flex flex-1">
        <Link href={href} aria-current={active ? "page" : undefined} className={`${tabClass} ${active ? "text-ink" : "text-muted"}`}>
          <Icon filled={active && tb.href !== "/works"}>{tb.icon}</Icon>
          {t[tb.key]}
        </Link>
      </li>
    );
  };

  return (
    <>
      <nav
        aria-label={t.label}
        className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-lg print:hidden lg:hidden"
      >
        <ul className="mx-auto flex h-16 max-w-md items-stretch px-2">
          {tab(tabs[0])}
          {tab(tabs[1])}
          <li className="flex flex-1">
            <Link
              href={estimasiHref}
              aria-current={estimasiActive ? "page" : undefined}
              className={`${tabClass} text-ink`}
            >
              <span
                className={`-my-0.5 grid h-7 w-11 place-items-center rounded-[10px] bg-accent text-on-accent ${estimasiActive ? "ring-2 ring-ink" : ""}`}
              >
                <Icon className="size-5">
                  <rect x="5" y="3" width="14" height="18" rx="2.5" />
                  <path d="M8.5 7h7M8.5 11h.01M12 11h.01M15.5 11h.01M8.5 14.5h.01M12 14.5h.01M15.5 14.5h.01M8.5 18h.01M12 18h3.5" />
                </Icon>
              </span>
              {t.estimate}
            </Link>
          </li>
          {tab(tabs[2])}
          <li className="flex flex-1">
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => sheet.current?.showModal()}
              className={`${tabClass} ${moreActive ? "text-ink" : "text-muted"}`}
            >
              <Icon>
                <path d="M4 7h16M4 12h16M4 17h10" />
              </Icon>
              {t.more}
            </button>
          </li>
        </ul>
      </nav>

      <dialog
        ref={sheet}
        aria-label={t.sheet}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="sheet fixed inset-x-0 bottom-0 top-auto m-0 w-full max-w-none rounded-t-[28px] bg-bg p-0 text-ink backdrop:bg-ink/40 backdrop:backdrop-blur-sm lg:hidden"
      >
        <div className="px-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-3">
          <div aria-hidden="true" className="mx-auto h-1.5 w-10 rounded-full bg-line" />
          <div className="mt-4 flex items-center justify-between">
            <p className="display text-lg font-bold">{t.menu}</p>
            <button
              type="button"
              onClick={close}
              aria-label={t.close}
              className="grid size-10 place-items-center rounded-full bg-surface"
            >
              <Icon>
                <path d="M6 6l12 12M18 6 6 18" />
              </Icon>
            </button>
          </div>
          <ul className="mt-3 divide-y divide-line">
            {moreItems.map((m) => (
              <li key={m.href}>
                <Link
                  href={m.href}
                  onClick={close}
                  aria-current={isActivePath(pathname, m.href) ? "page" : undefined}
                  className="flex items-center justify-between py-4 text-base font-medium aria-[current=page]:font-bold"
                >
                  {m.label}
                  <svg viewBox="0 0 24 24" className="size-5 text-muted" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center justify-between rounded-2xl bg-surface px-4 py-2">
            <span className="text-sm font-medium">{t.language}</span>
            <LanguageSwitch />
          </div>
          <ButtonLink href={lp(locale, "/contact")} size="lg" variant="accent" onClick={close} className="mt-4 w-full">
            {ui[locale].header.cta}
          </ButtonLink>
          <p className="mt-4 text-center text-sm text-muted">
            {t.orChat}{" "}
            <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline">
              WhatsApp {site.whatsapp}
            </a>
          </p>
        </div>
      </dialog>
    </>
  );
}
