import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/reveal";

/** Judul section dua nada (Figma: kata kedua beraksen). Aksen = warna muted dari palet. */
export function SectionHeading({
  title,
  accent,
  description,
  id,
  actions,
  eyebrow,
}: {
  title: string;
  accent?: string;
  description?: string;
  id?: string;
  actions?: ReactNode;
  eyebrow?: string;
}) {
  return (
    <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <Reveal className="flex-1">
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h2 id={id} className="display text-3xl font-bold md:text-5xl md:leading-[1.2]">
          {title}
          {accent && <span className="text-muted"> {accent}</span>}
        </h2>
        {description && <p className="mt-3 max-w-2xl text-muted md:text-lg">{description}</p>}
      </Reveal>
      {actions && (
        <Reveal delay={0.15} className="flex flex-wrap items-center gap-1">
          {actions}
        </Reveal>
      )}
    </div>
  );
}
