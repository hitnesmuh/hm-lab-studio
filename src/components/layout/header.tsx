"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { isActivePath as isActive } from "@/lib/nav";
import { localeFromPath, lp } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { LanguageSwitch } from "./language-switch";

export function Header() {
  const pathname = usePathname();
  const locale = localeFromPath(pathname ?? "/");
  const t = ui[locale];
  const navItems = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/services", label: t.nav.services },
    { href: "/works", label: t.nav.works },
    // Insight baru tersedia dalam Bahasa Indonesia.
    ...(locale === "id" ? [{ href: "/insights", label: t.nav.insights }] : []),
    { href: "/contact", label: t.nav.contact },
  ].map((i) => ({ ...i, href: lp(locale, i.href) }));

  return (
    <header className="sticky top-0 z-40 pt-4 md:pt-[22px]">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-bg focus:p-2">
        {t.header.skip}
      </a>
      <div className="mx-auto flex h-14 max-w-[1240px] items-center justify-between gap-2 px-4 sm:gap-4 md:h-[70px] md:px-6 xl:px-0">
        <Link
          href={lp(locale, "/")}
          aria-label={t.header.home}
          className="flex h-full items-center rounded-full bg-surface/80 px-4 backdrop-blur sm:px-5"
        >
          <Logo />
        </Link>

        <nav aria-label={t.header.primary} className="hidden h-full rounded-full bg-surface/80 px-5 backdrop-blur lg:block">
          <ul className="flex h-full items-center gap-0.5 xl:gap-2">
            {navItems.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center gap-2 px-1.5 py-2 text-sm xl:px-2 transition-colors ${
                      active ? "font-semibold text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {active && <span aria-hidden="true" className="size-2 rounded-full bg-accent ring-2 ring-ink/10" />}
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden h-full items-center gap-5 rounded-full bg-surface/80 pl-5 pr-3 backdrop-blur lg:flex">
          <LanguageSwitch />
          <ThemeToggle />
          <ButtonLink href={lp(locale, "/contact")} variant="accent">{t.header.cta}</ButtonLink>
        </div>

        {/* < lg: navigasi pindah ke tab bar bawah (TabBar); header cukup tema + CTA. */}
        <div className="flex h-full items-center gap-2 lg:hidden">
          <div className="flex h-full items-center gap-2 rounded-full bg-surface/80 px-3 backdrop-blur">
            {/* HP: ganti bahasa ada di lembar "Lainnya" tab bar; header terlalu sempit. */}
            <LanguageSwitch className="hidden sm:block" />
            <ThemeToggle />
          </div>
          {/* Tablet saja: di HP, CTA ada di lembar "Lainnya" tab bar. */}
          <div className="hidden h-full sm:block">
            <ButtonLink href={lp(locale, "/contact")} variant="accent" className="h-full">
              {t.header.cta}
            </ButtonLink>
          </div>
        </div>
      </div>
    </header>
  );
}
