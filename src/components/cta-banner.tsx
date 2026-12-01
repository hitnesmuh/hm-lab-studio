import { ButtonLink } from "@/components/ui/button";

export function CtaBanner({ title = "Punya ide produk? Mari wujudkan bersama." }: { title?: string }) {
  return (
    <section aria-labelledby="cta-title" className="mx-auto max-w-[1200px] px-4 md:px-8">
      <div className="rounded-[var(--radius-card)] bg-ink px-6 py-16 text-on-ink md:px-16 md:py-24">
        <h2 id="cta-title" className="display max-w-3xl text-3xl font-bold md:text-5xl">
          {title}
        </h2>
        <ButtonLink href="/contact" className="mt-10 !bg-on-ink !text-ink">
          Diskusikan Proyek
        </ButtonLink>
      </div>
    </section>
  );
}
