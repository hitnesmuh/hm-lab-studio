"use client";

import { useSyncExternalStore } from "react";
import { useUi } from "@/i18n/client";

type Theme = "light" | "dark";
const STORAGE_KEY = "theme";

/** Skrip inline di <head>: pasang data-theme sebelum paint agar tidak berkedip. */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${STORAGE_KEY}");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}})();`;

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

const getTheme = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

/** Saklar tema (Figma: User Icon Container 56×30 dengan knob 24px). */
export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "light" as Theme);
  const dark = theme === "dark";
  const label = useUi().theme.dark;

  const toggle = () => {
    const next: Theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* penyimpanan diblokir: tema tetap berlaku untuk sesi ini */
    }
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label={label}
      onClick={toggle}
      className="relative h-[30px] w-14 shrink-0 rounded-full border border-line bg-bg transition-colors"
    >
      <span
        aria-hidden="true"
        className={`absolute top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded-full bg-ink text-on-ink transition-[left] duration-200 motion-reduce:transition-none ${
          dark ? "left-[27px]" : "left-[2px]"
        }`}
      >
        {dark ? (
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" strokeLinejoin="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" strokeLinecap="round" />
          </svg>
        )}
      </span>
    </button>
  );
}
