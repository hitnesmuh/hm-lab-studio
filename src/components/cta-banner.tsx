import { ButtonLink } from "@/components/ui/button";

export function CtaBanner({
  title = "Punya ide produk? Mari wujudkan bersama.",
  description = "Ceritakan proyek Anda. Kami akan menghubungi Anda untuk menjadwalkan sesi diskusi awal.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="mx-auto max-w-[1240px] px-4 md:px-0">
      <div className="flex flex-col gap-8 rounded-[20px] border border-line bg-surface p-6 md:flex-row md:items-center md:gap-10 md:p-10">
        <div className="flex-1">
          <h2 id="cta-title" className="display text-2xl font-bold md:text-4xl md:leading-[1.5]">
            {title}
          </h2>
          <p className="mt-2 text-muted">{description}</p>
        </div>
        <ButtonLink href="/contact" arrow={false} className="shrink-0 md:text-base md:font-semibold">
          Hubungi Kami Sekarang
        </ButtonLink>
      </div>
    </section>
  );
}
