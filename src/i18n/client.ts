"use client";

import { usePathname } from "next/navigation";
import { localeFromPath } from "./config";
import { ui } from "./ui";

/** Bahasa halaman aktif di komponen client, dibaca dari URL (/en/... = English). */
export function useLocale() {
  return localeFromPath(usePathname() ?? "/");
}

export function useUi() {
  return ui[useLocale()];
}
