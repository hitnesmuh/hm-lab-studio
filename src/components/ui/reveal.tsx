"use client";

import { useEffect, useRef, type ElementType, type HTMLAttributes, type ReactNode } from "react";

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
    const show = (instant = false) => {
      // Pengaman tampil instan (tanpa transisi): tidak ada teks setengah transparan
      // saat alat audit (Lighthouse/axe) memeriksa kontras.
      if (instant) el.dataset.instant = "";
      el.dataset.shown = "";
      io.disconnect();
      clearTimeout(fallback);
    };
    const io = new IntersectionObserver(([entry]) => entry.isIntersecting && show(), {
      rootMargin: "0px 0px -8% 0px",
    });
    io.observe(el);
    // Pengaman: jangan pernah biarkan konten tersembunyi bila observer tidak terpicu
    // (mis. tab di latar belakang, alat screenshot, atau browser yang tidak biasa).
    const fallback = setTimeout(() => show(true), 2500);
    return () => {
      io.disconnect();
      clearTimeout(fallback);
    };
  }, []);
  return (
    <Tag {...rest} ref={ref} data-reveal={variant} className={className} style={delay ? { transitionDelay: `${delay}s` } : undefined}>
      {children}
    </Tag>
  );
}
