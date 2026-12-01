"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import type { CaseStudy, ServiceSlug } from "@/lib/content/types";
import { CaseStudyCard } from "@/components/cards";

export function WorksGrid({
  studies,
  filters,
}: {
  studies: CaseStudy[];
  filters: { slug: ServiceSlug; label: string }[];
}) {
  const [active, setActive] = useState<ServiceSlug | "all">("all");
  const reduce = useReducedMotion();
  const shown = active === "all" ? studies : studies.filter((s) => s.services.includes(active));
  const chips = [{ slug: "all" as const, label: "Semua" }, ...filters];

  return (
    <>
      <div role="group" aria-label="Filter layanan" className="-mx-4 mt-12 flex gap-3 overflow-x-auto px-4 pb-2">
        {chips.map((c) => (
          <button
            key={c.slug}
            type="button"
            aria-pressed={active === c.slug}
            onClick={() => setActive(c.slug)}
            className="shrink-0 rounded-full border border-line px-5 py-2 text-sm aria-pressed:bg-ink aria-pressed:text-on-ink"
          >
            {c.label}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{shown.length} proyek ditampilkan</p>
      <motion.ul layout={!reduce} className="mt-10 grid gap-10 md:grid-cols-3">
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
              <CaseStudyCard study={s} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {shown.length === 0 && <p className="mt-10 text-muted">Belum ada proyek untuk layanan ini.</p>}
    </>
  );
}
