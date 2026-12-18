"use client";

import { useEffect, useRef, type ElementType, type HTMLAttributes, type ReactNode } from "react";

/** Satu IntersectionObserver untuk semua Reveal (lebih ringan daripada satu per elemen). */
let sharedIo: IntersectionObserver | null = null;
const callbacks = new WeakMap<Element, () => void>();
function observe(el: Element, cb: () => void) {
  sharedIo ??= new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && callbacks.get(e.target)?.()),
    { rootMargin: "0px 0px -8% 0px" },
  );
  callbacks.set(el, cb);
  sharedIo.observe(el);
}
function unobserve(el: Element) {
  callbacks.delete(el);
  sharedIo?.unobserve(el);
}

export type RevealVariant = "up" | "left" | "right" | "scale";

/**
 * Animasi masuk saat elemen terlihat di viewport (CSS di globals.css, [data-reveal]).
 * Tanpa library animasi: IntersectionObserver hanya menandai data-shown.
 * Reduced motion: fade singkat saja, diatur di CSS. Tanpa JS: konten langsung tampil.
 */
export function Reveal({
  children,
  delay = 0,
  variant = "up",
  as: Tag = "div",
  className,
  ...rest
}: HTMLAttributes<HTMLElement> & {
  children: ReactNode;
  delay?: number;
  variant?: RevealVariant;
  as?: ElementType;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let done = false;
    const show = (instant = false) => {
      if (done) return;
      done = true;
      // Pengaman tampil instan (tanpa transisi): tidak ada teks setengah transparan
      // saat alat audit (Lighthouse/axe) memeriksa kontras.
      if (instant) el.dataset.instant = "";
      el.dataset.shown = "";
      unobserve(el);
      clearTimeout(fallback);
    };
    observe(el, () => show());
    // Pengaman bila observer tidak terpicu (tab latar belakang, alat screenshot): hanya elemen
    // yang dekat viewport yang dipaksa tampil, agar tidak ada lonjakan render untuk seluruh halaman.
    const fallback = setTimeout(() => {
      if (el.getBoundingClientRect().top < window.innerHeight * 1.5) show(true);
    }, 2500);
    return () => {
      unobserve(el);
      clearTimeout(fallback);
    };
  }, []);
  return (
    <Tag {...rest} ref={ref} data-reveal={variant} className={className} style={delay ? { transitionDelay: `${delay}s` } : undefined}>
      {children}
    </Tag>
  );
}
