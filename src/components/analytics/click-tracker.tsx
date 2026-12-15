"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { eventForHref, trackEvent } from "@/lib/track";

/** Satu listener untuk seluruh situs: catat klik CTA kontak, WhatsApp, email, dan telepon. */
export function ClickTracker() {
  const pathname = usePathname();
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const name = eventForHref(href);
      if (!name) return;
      const label = (a.getAttribute("data-track-label") ?? a.textContent ?? "").trim().slice(0, 60);
      trackEvent(name, { page: pathname, label });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [pathname]);
  return null;
}
