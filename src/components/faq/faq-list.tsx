import { Chevron } from "@/components/ui/button";
import type { FaqItem } from "@/content/faq";

/** Akordeon FAQ (details/summary, tanpa JS). */
export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="flex flex-col gap-4">
      {items.map((f) => (
        <details
          key={f.question}
          name="faq"
          className="group rounded-[20px] border border-transparent bg-surface px-6 py-5 transition-colors hover:border-line open:border-line"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
            {f.question}
            <Chevron className="size-5 shrink-0 rotate-90 transition-transform duration-200 group-open:-rotate-90 motion-reduce:transition-none" />
          </summary>
          <div className="details-body mt-3 max-w-4xl space-y-2 text-sm text-muted md:text-base">
            {f.answer.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {f.bullets && (
              <ul className="list-disc space-y-1 pl-5">
                {f.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}

/** FAQPage JSON-LD dari daftar FAQ. */
export const faqSchema = (items: FaqItem[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: [...f.answer, ...(f.bullets ?? [])].join(" ") },
  })),
});
