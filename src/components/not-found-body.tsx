"use client";

import { ButtonLink } from "@/components/ui/button";
import { useLocale } from "@/i18n/client";
import { lp } from "@/i18n/config";
import { ui } from "@/i18n/ui";

/** Isi halaman 404 mengikuti bahasa URL yang diminta (/en/... = English). */
export function NotFoundBody() {
  const locale = useLocale();
  const t = ui[locale].notFound;
  return (
    <section lang={locale} className="mx-auto max-w-[1200px] px-4 py-24 md:px-8">
      <p className="eyebrow">404</p>
      <h1 className="display mt-4 text-5xl font-bold">{t.title}</h1>
      <p className="mt-6 text-muted">{t.body}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href={lp(locale, "/")}>{t.home}</ButtonLink>
        <ButtonLink href={lp(locale, "/services")} variant="secondary" arrow={false}>{t.services}</ButtonLink>
        <ButtonLink href={lp(locale, "/works")} variant="secondary" arrow={false}>{t.works}</ButtonLink>
      </div>
    </section>
  );
}
