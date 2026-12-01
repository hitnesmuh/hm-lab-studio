import Link from "next/link";
import type { CaseStudy, Service } from "@/lib/content";
import { getService } from "@/lib/content";

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex h-full flex-col justify-between rounded-[var(--radius-card)] border border-line p-8 transition duration-250 hover:-translate-y-1 hover:shadow-lg motion-reduce:hover:translate-y-0"
    >
      <span className="eyebrow">{String(index + 1).padStart(2, "0")}</span>
      <div className="mt-12">
        <h3 className="display text-2xl font-bold">{service.name}</h3>
        <p className="mt-3 text-muted">{service.summary}</p>
        <span className="mt-6 inline-block text-sm font-medium group-hover:underline">Pelajari layanan →</span>
      </div>
    </Link>
  );
}

export function CaseStudyCard({ study, large = false }: { study: CaseStudy; large?: boolean }) {
  return (
    <Link href={`/works/${study.slug}`} className="group block">
      <div
        className={`overflow-hidden rounded-[var(--radius-card)] bg-surface ${large ? "aspect-[16/10]" : "aspect-[4/3]"}`}
      >
        <div className="grid size-full place-items-center text-sm text-muted transition duration-250 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100">
          [TBD: cover {study.slug}]
        </div>
      </div>
      <p className="eyebrow mt-4">{study.services.map((s) => getService(s)?.shortName).join(" · ")}</p>
      <h3 className="mt-2 text-xl font-semibold">{study.title}</h3>
      <p className="mt-1 text-muted">{study.summary}</p>
    </Link>
  );
}
