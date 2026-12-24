"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";

const navItems = [{ href: "/", label: "Beranda" }, ...site.nav];

// Di Vercel, render untuk bot (blocking metadata) memberi usePathname() "/index" untuk Home,
// sementara browser memberi "/": samakan agar tidak terjadi hydration mismatch (React #418).
const normalize = (pathname: string) => (pathname === "/index" ? "/" : pathname);
const isActive = (pathname: string, href: string) => {
  const p = normalize(pathname);
  return href === "/" ? p === "/" : p.startsWith(href);
};

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector("a")?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 pt-4 md:pt-[22px]">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-bg focus:p-2">
        Lewati ke konten
      </a>
      <div className="mx-auto flex h-14 max-w-[1240px] items-center justify-between gap-2 px-4 sm:gap-4 md:h-[70px] md:px-0 lg:px-0">
        <Link
          href="/"
          aria-label="HITS Digital Studio, beranda"
          className="flex h-full items-center rounded-full bg-surface/80 px-4 backdrop-blur sm:px-5"
        >
          <Logo />
        </Link>

        <nav aria-label="Utama" className="hidden h-full rounded-full bg-surface/80 px-5 backdrop-blur lg:block">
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
          <ThemeToggle />
          <ButtonLink href="/contact" variant="accent">Diskusikan Proyek</ButtonLink>
        </div>

        <div className="flex h-full items-center gap-2 lg:hidden">
          <div className="hidden h-full items-center rounded-full bg-surface/80 px-3 backdrop-blur sm:flex">
            <ThemeToggle />
          </div>
          <button
            type="button"
            className="flex h-full items-center rounded-full bg-surface/80 px-4 text-sm uppercase tracking-[0.2em] backdrop-blur sm:px-5"
            aria-expanded={open}
            aria-controls={open ? "mobile-menu" : undefined}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden="true">{open ? "Tutup" : "Menu"}</span>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" ref={menuRef} className="fixed inset-0 top-20 z-30 bg-bg px-4 py-8 lg:hidden">
          <nav aria-label="Mobile">
            <ul className="flex flex-col gap-6">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className="display text-3xl font-bold aria-[current=page]:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {/* Di layar < 640px saklar tema tidak muat di header, jadi tampil di sini. */}
          <div className="mt-10 flex items-center justify-between border-t border-line pt-6 sm:hidden">
            <span className="text-sm text-muted" aria-hidden="true">Mode gelap</span>
            <ThemeToggle />
          </div>
          <ButtonLink href="/contact" size="lg" variant="accent" onClick={() => setOpen(false)} className="mt-10 w-full">
            Diskusikan Proyek
          </ButtonLink>
        </div>
      )}
    </header>
  );
}
