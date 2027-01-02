"use client";

import { useState } from "react";
import type { CaseStudy, ProjectCategory } from "@/lib/content/types";
import { ProjectCard } from "@/components/page-sections";
import type { Locale } from "@/i18n/config";
import { categoryLabel, ui } from "@/i18n/ui";

export function WorksGrid({
  studies,
  categories,
  locale = "id",
}: {
  studies: CaseStudy[];
  categories: ProjectCategory[];
  locale?: Locale;
}) {
  const t = ui[locale].worksGrid;
  const [active, setActive] = useState<ProjectCategory | "all">("all");
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const shown = studies.filter(
    (s) =>
      (active === "all" || s.categories.includes(active)) &&
      (!q || `${s.title} ${s.client} ${s.industry}`.toLowerCase().includes(q)),
  );
  const chips = [{ slug: "all" as const, label: t.all }, ...categories.map((c) => ({ slug: c, label: categoryLabel(locale, c) }))];

  return (
    <>
      <label className="flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-3 focus-within:outline focus-within:outline-2 focus-within:outline-ink">
        <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-muted" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" strokeLinecap="round" />
        </svg>
        <span className="sr-only">{t.search}</span>
        <input
          type="search"
          name="q"
          id="cari-proyek"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.placeholder}
          className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
        />
      </label>

      <div role="group" aria-label={t.filter} className="-mx-4 mt-6 flex gap-5 overflow-x-auto px-4 pb-2 md:mx-0 md:px-0">
        {chips.map((c) => (
          <button
            key={c.slug}
            type="button"
            aria-pressed={active === c.slug}
            onClick={() => setActive(c.slug)}
            className="shrink-0 py-3 text-sm text-muted hover:text-ink aria-pressed:font-semibold aria-pressed:text-ink aria-pressed:underline aria-pressed:underline-offset-8"
          >
            {c.label}
          </button>
        ))}
      </div>

      <h2 className="sr-only">{t.list}</h2>
      <p className="sr-only" aria-live="polite">{t.count(shown.length)}</p>
      {/* key = filter aktif: grid dipasang ulang, kartu fade-in lewat CSS (.fade-in). */}
      <ul key={`${active}|${q}`} className="mt-6 grid gap-5 md:grid-cols-3">
        {shown.map((s) => (
          <li key={s.slug} className="fade-in">
            <ProjectCard study={s} locale={locale} />
          </li>
        ))}
      </ul>
      {shown.length === 0 && <p className="mt-10 text-muted">{t.empty}</p>}
    </>
  );
}
