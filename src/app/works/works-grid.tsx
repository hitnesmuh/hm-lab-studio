"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import type { CaseStudy, ProjectCategory } from "@/lib/content/types";
import { ProjectCard } from "@/components/page-sections";

export function WorksGrid({
  studies,
  categories,
}: {
  studies: CaseStudy[];
  categories: ProjectCategory[];
}) {
  const [active, setActive] = useState<ProjectCategory | "all">("all");
  const [query, setQuery] = useState("");
  const reduce = useReducedMotion();
  const q = query.trim().toLowerCase();
  const shown = studies.filter(
    (s) =>
      (active === "all" || s.categories.includes(active)) &&
      (!q || `${s.title} ${s.client} ${s.industry}`.toLowerCase().includes(q)),
  );
  const chips = [{ slug: "all" as const, label: "Semua Karya" }, ...categories.map((c) => ({ slug: c, label: c }))];

  return (
    <>
      <label className="flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-3 focus-within:outline focus-within:outline-2 focus-within:outline-ink">
        <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-muted" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" strokeLinecap="round" />
        </svg>
        <span className="sr-only">Cari proyek</span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari proyek ..."
          className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
        />
      </label>

      <div role="group" aria-label="Filter kategori" className="-mx-4 mt-6 flex gap-5 overflow-x-auto px-4 pb-2 md:mx-0 md:px-0">
        {chips.map((c) => (
          <button
            key={c.slug}
            type="button"
            aria-pressed={active === c.slug}
            onClick={() => setActive(c.slug)}
            className="shrink-0 py-1 text-sm text-muted hover:text-ink aria-pressed:font-semibold aria-pressed:text-ink aria-pressed:underline aria-pressed:underline-offset-8"
          >
            {c.label}
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">{shown.length} proyek ditampilkan</p>
      <motion.ul layout={!reduce} className="mt-6 grid gap-5 md:grid-cols-3">
        <AnimatePresence initial={false}>
          {shown.map((s) => (
            <motion.li
              key={s.slug}
              layout={!reduce}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.3 }}
            >
              <ProjectCard study={s} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {shown.length === 0 && <p className="mt-10 text-muted">Tidak ada proyek yang cocok.</p>}
    </>
  );
}
