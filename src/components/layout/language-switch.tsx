"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { localeFromPath, localeMeta, locales, switchPath } from "@/i18n/config";
import { ui } from "@/i18n/ui";

/** Tombol ganti bahasa "ID | EN": ke halaman yang sama di bahasa lain bila tersedia. */
export function LanguageSwitch({ className = "" }: { className?: string }) {
  const pathname = usePathname() ?? "/";
  const current = localeFromPath(pathname);
  return (
    <nav aria-label={ui[current].header.language} className={className}>
      <ul className="flex items-center gap-0.5 text-xs font-semibold">
        {locales.map((l) => (
          <li key={l}>
            <Link
              href={switchPath(pathname, l)}
              hrefLang={localeMeta[l].hreflang}
              lang={localeMeta[l].hreflang}
              aria-current={l === current ? "true" : undefined}
              aria-label={localeMeta[l].label}
              className="grid h-8 min-w-8 place-items-center rounded-full px-2 text-muted transition-colors hover:text-ink aria-[current=true]:bg-ink aria-[current=true]:text-on-ink"
            >
              {localeMeta[l].short}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/**
 * Menyamakan <html lang> dengan bahasa halaman saat berpindah halaman di sisi client
 * (layout akar dirender sekali dengan lang="id"; /en memasang "en" lewat skrip di app/en/layout.tsx).
 */
export function HtmlLang() {
  const lang = localeFromPath(usePathname() ?? "/");
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return null;
}
