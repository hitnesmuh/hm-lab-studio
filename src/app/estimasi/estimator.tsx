"use client";

import { useState } from "react";
import { addOns, rush, tiers } from "@/content/pricing";
import { ButtonLink } from "@/components/ui/button";
import { activeAddOns, computeEstimate, contactHref, formatPrice, formatWeeks, type EstimateInput, type ServiceSlug } from "@/lib/estimate";
import { serviceOptions } from "@/lib/inquiry/options";
import { trackEvent } from "@/lib/track";
import type { Locale } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { addOnTextEn, tierTextEn } from "@/content/en/pricing";

const tierText = (locale: Locale, slug: ServiceSlug, t: { id: string; label: string; hint: string }) =>
  locale === "en" ? (tierTextEn[slug]?.[t.id] ?? t) : t;
const addOnText = (locale: Locale, a: { id: string; label: string }) => (locale === "en" ? (addOnTextEn[a.id] ?? a.label) : a.label);

const names: Record<ServiceSlug, string> = {
  "ui-ux-design": "UI/UX Design",
  "website-development": "Website Development",
  "web-app-development": "Web App Development",
  "mobile-development": "Mobile Development",
};

const box = "rounded-[20px] bg-surface p-5 md:p-8";
const legend = "display float-left mb-4 w-full text-lg font-bold md:text-xl";
const chip =
  "flex cursor-pointer items-center gap-2 rounded-full border border-line px-4 py-2 text-sm has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-on-ink has-[:focus-visible]:outline has-[:focus-visible]:outline-2";
const card =
  "flex cursor-pointer flex-col gap-1 rounded-2xl border border-line bg-bg p-4 has-[:checked]:border-ink has-[:checked]:ring-2 has-[:checked]:ring-ink has-[:focus-visible]:outline has-[:focus-visible]:outline-2";

function summaryText(input: EstimateInput, price: string, weeks: string, locale: Locale) {
  const t = ui[locale].estimator;
  const lines = (Object.entries(input.services) as [ServiceSlug, string][]).map(([slug, tierId]) => {
    const tier = tiers[slug].find((x) => x.id === tierId);
    return `- ${names[slug]}: ${tier ? tierText(locale, slug, tier).label : ""}`;
  });
  const extras = activeAddOns(input).map((a) => addOnText(locale, a));
  return [
    t.summaryIntro,
    ...lines,
    extras.length ? `- ${t.summaryExtras}: ${extras.join(", ")}` : null,
    `- ${t.summaryTimeline(input.rush)}`,
    `${t.summaryEstimate}: ${price}, ${weeks}.`,
    "",
    t.summaryGoal,
  ]
    .filter((l) => l !== null)
    .join("\n");
}

export function Estimator({ locale = "id" }: { locale?: Locale }) {
  const t = ui[locale].estimator;
  const [services, setServices] = useState<Partial<Record<ServiceSlug, string>>>({});
  const [picked, setPicked] = useState<string[]>([]);
  const [isRush, setRush] = useState(false);

  const input: EstimateInput = { services, addOns: picked, rush: isRush };
  const estimate = computeEstimate(input);
  const selected = serviceOptions.filter((s) => s in services);
  const availableAddOns = addOns.filter((a) => a.services.some((s) => s in services));

  const toggleService = (slug: ServiceSlug) =>
    setServices((prev) => {
      const next = { ...prev };
      if (slug in next) delete next[slug];
      else next[slug] = tiers[slug][1].id; // default: tier tengah
      return next;
    });

  const price = estimate ? formatPrice(estimate.price, locale) : null;
  const weeks = estimate ? formatWeeks(estimate.weeks, locale) : null;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:items-start lg:gap-10">
      <div className="space-y-5 md:space-y-6">
        <fieldset className={box}>
          <legend className={legend}>{t.step1}</legend>
          <div className="clear-both flex flex-wrap gap-3">
            {serviceOptions.map((slug) => (
              <label key={slug} className={chip}>
                <input type="checkbox" className="sr-only" checked={slug in services} onChange={() => toggleService(slug)} />
                {names[slug]}
              </label>
            ))}
          </div>
          {!selected.length && <p className="clear-both pt-4 text-sm text-muted">{t.pickHint}</p>}
        </fieldset>

        {selected.map((slug, i) => (
          <fieldset key={slug} className={box}>
            <legend className={legend}>{t.scale(i + 2, names[slug])}</legend>
            <div className="clear-both grid gap-3 sm:grid-cols-3">
              {tiers[slug].map((tier) => {
                const text = tierText(locale, slug, tier);
                return (
                  <label key={tier.id} className={card}>
                    <input
                      type="radio"
                      name={`tier-${slug}`}
                      className="sr-only"
                      checked={services[slug] === tier.id}
                      onChange={() => setServices((prev) => ({ ...prev, [slug]: tier.id }))}
                    />
                    <span className="font-semibold">{text.label}</span>
                    <span className="text-sm text-muted">{text.hint}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}

        {selected.length > 0 && (
          <>
            {availableAddOns.length > 0 && (
              <fieldset className={box}>
                <legend className={legend}>{t.extras(selected.length + 2)}</legend>
                <div className="clear-both flex flex-wrap gap-3">
                  {availableAddOns.map((a) => (
                    <label key={a.id} className={chip}>
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={picked.includes(a.id)}
                        onChange={(e) => setPicked((p) => (e.target.checked ? [...p, a.id] : p.filter((x) => x !== a.id)))}
                      />
                      {addOnText(locale, a)}
                    </label>
                  ))}
                </div>
              </fieldset>
            )}

            <fieldset className={box}>
              <legend className={legend}>{t.timeline(selected.length + (availableAddOns.length ? 3 : 2))}</legend>
              <div className="clear-both grid gap-3 sm:grid-cols-2">
                <label className={card}>
                  <input type="radio" name="timeline" className="sr-only" checked={!isRush} onChange={() => setRush(false)} />
                  <span className="font-semibold">{t.normal}</span>
                  <span className="text-sm text-muted">{t.normalHint}</span>
                </label>
                <label className={card}>
                  <input type="radio" name="timeline" className="sr-only" checked={isRush} onChange={() => setRush(true)} />
                  <span className="font-semibold">{t.rush}</span>
                  <span className="text-sm text-muted">{t.rushHint(Math.round((1 - rush.weeksFactor) * 100), rush.costPercent)}</span>
                </label>
              </div>
            </fieldset>
          </>
        )}
      </div>

      <aside aria-label={t.result} className="rounded-[20px] bg-ink p-6 text-on-ink md:p-8 lg:sticky lg:top-32">
        <p className="text-sm opacity-70">{t.cost}</p>
        <div aria-live="polite" aria-atomic="true">
          {estimate ? (
            <>
              <p className="display mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-bold normal-case! leading-tight">{price}</p>
              <p className="mt-4 text-sm opacity-70">{t.duration}</p>
              <p className="mt-1 text-xl font-semibold">{weeks}</p>
            </>
          ) : (
            <p className="mt-2 text-lg font-semibold">{t.empty}</p>
          )}
        </div>
        <p className="mt-6 text-xs leading-relaxed opacity-70">
          {t.disclaimer}
        </p>
        {estimate && price && weeks && (
          <ButtonLink
            href={contactHref(input, estimate, summaryText(input, price, weeks, locale), locale)}
            variant="accent"
            size="lg"
            className="mt-6 w-full"
            onClick={() => trackEvent("Estimate Sent", { services: selected.join(","), max: estimate.price[1] })}
          >
            {t.send}
          </ButtonLink>
        )}
      </aside>
    </div>
  );
}
