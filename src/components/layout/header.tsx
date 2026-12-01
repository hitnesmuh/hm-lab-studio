"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { ButtonLink } from "@/components/ui/button";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled ? "border-b border-line bg-bg/80 backdrop-blur" : "bg-bg"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-bg focus:p-2">
        Lewati ke konten
      </a>
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 md:h-20 md:px-8">
        <Link href="/" className="display text-lg font-bold tracking-wider" aria-label="HM Lab Studio, beranda">
          HM<span className="font-medium"> LAB</span>
        </Link>

        <nav aria-label="Utama" className="hidden md:block">
          <ul className="flex gap-10 text-xs uppercase tracking-[0.2em]">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={pathname.startsWith(item.href) ? "page" : undefined}
                  className="hover:underline aria-[current=page]:underline underline-offset-4"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden md:block">
          <ButtonLink href="/contact">Diskusikan Proyek</ButtonLink>
        </div>

        <button
          type="button"
          className="md:hidden p-2"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true" className="block text-sm uppercase tracking-[0.2em]">
            {open ? "Tutup" : "Menu"}
          </span>
        </button>
      </div>

      {open && (
        <div id="mobile-menu" ref={menuRef} className="fixed inset-0 top-16 z-30 bg-bg px-4 py-8 md:hidden">
          <nav aria-label="Mobile">
            <ul className="flex flex-col gap-6">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={() => setOpen(false)} className="display text-3xl font-bold">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ButtonLink href="/contact" onClick={() => setOpen(false)} className="mt-10 w-full">
            Diskusikan Proyek
          </ButtonLink>
        </div>
      )}
    </header>
  );
}
