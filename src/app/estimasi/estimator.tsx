"use client";

import { useState } from "react";
import { addOns, rush, tiers } from "@/content/pricing";
import { ButtonLink } from "@/components/ui/button";
import { activeAddOns, computeEstimate, contactHref, formatPrice, formatWeeks, type EstimateInput, type ServiceSlug } from "@/lib/estimate";
import { serviceOptions } from "@/lib/inquiry/options";
import { trackEvent } from "@/lib/track";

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

function summaryText(input: EstimateInput, price: string, weeks: string) {
  const lines = (Object.entries(input.services) as [ServiceSlug, string][]).map(
    ([slug, tierId]) => `- ${names[slug]}: ${tiers[slug].find((t) => t.id === tierId)?.label}`,
  );
  const extras = activeAddOns(input).map((a) => a.label);
  return [
    "Halo, saya mencoba kalkulator estimasi di website:",
    ...lines,
    extras.length ? `- Tambahan: ${extras.join(", ")}` : null,
    `- Timeline: ${input.rush ? "dipercepat" : "normal"}`,
    `Estimasi: ${price}, ${weeks}.`,
    "",
    "Tujuan proyek saya: ",
  ]
    .filter((l) => l !== null)
    .join("\n");
}

export function Estimator() {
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

  const price = estimate ? formatPrice(estimate.price) : null;
  const weeks = estimate ? formatWeeks(estimate.weeks) : null;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:items-start lg:gap-10">
      <div className="space-y-5 md:space-y-6">
        <fieldset className={box}>
          <legend className={legend}>1. Layanan yang dibutuhkan</legend>
          <div className="clear-both flex flex-wrap gap-3">
            {serviceOptions.map((slug) => (
              <label key={slug} className={chip}>
                <input type="checkbox" className="sr-only" checked={slug in services} onChange={() => toggleService(slug)} />
                {names[slug]}
              </label>
            ))}
          </div>
          {!selected.length && <p className="clear-both pt-4 text-sm text-muted">Pilih satu atau lebih. Bisa digabung, misalnya UI/UX + Mobile.</p>}
        </fieldset>

        {selected.map((slug, i) => (
          <fieldset key={slug} className={box}>
            <legend className={legend}>
              {i + 2}. Skala {names[slug]}
            </legend>
            <div className="clear-both grid gap-3 sm:grid-cols-3">
              {tiers[slug].map((t) => (
                <label key={t.id} className={card}>
                  <input
                    type="radio"
                    name={`tier-${slug}`}
                    className="sr-only"
                    checked={services[slug] === t.id}
                    onChange={() => setServices((prev) => ({ ...prev, [slug]: t.id }))}
                  />
                  <span className="font-semibold">{t.label}</span>
                  <span className="text-sm text-muted">{t.hint}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}

        {selected.length > 0 && (
          <>
            {availableAddOns.length > 0 && (
              <fieldset className={box}>
                <legend className={legend}>{selected.length + 2}. Kebutuhan tambahan</legend>
                <div className="clear-both flex flex-wrap gap-3">
                  {availableAddOns.map((a) => (
                    <label key={a.id} className={chip}>
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={picked.includes(a.id)}
                        onChange={(e) => setPicked((p) => (e.target.checked ? [...p, a.id] : p.filter((x) => x !== a.id)))}
                      />
                      {a.label}
                    </label>
                  ))}
                </div>
              </fieldset>
            )}

            <fieldset className={box}>
              <legend className={legend}>{selected.length + (availableAddOns.length ? 3 : 2)}. Timeline</legend>
              <div className="clear-both grid gap-3 sm:grid-cols-2">
                <label className={card}>
                  <input type="radio" name="timeline" className="sr-only" checked={!isRush} onChange={() => setRush(false)} />
                  <span className="font-semibold">Normal</span>
                  <span className="text-sm text-muted">Jadwal standar tim kami</span>
                </label>
                <label className={card}>
                  <input type="radio" name="timeline" className="sr-only" checked={isRush} onChange={() => setRush(true)} />
                  <span className="font-semibold">Dipercepat</span>
                  <span className="text-sm text-muted">
                    Sekitar {Math.round((1 - rush.weeksFactor) * 100)}% lebih cepat, biaya +{rush.costPercent}%
                  </span>
                </label>
              </div>
            </fieldset>
          </>
        )}
      </div>

      <aside aria-label="Hasil estimasi" className="rounded-[20px] bg-ink p-6 text-on-ink md:p-8 lg:sticky lg:top-32">
        <p className="text-sm opacity-70">Estimasi biaya</p>
        <div aria-live="polite" aria-atomic="true">
          {estimate ? (
            <>
              <p className="display mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-bold normal-case! leading-tight">{price}</p>
              <p className="mt-4 text-sm opacity-70">Estimasi durasi</p>
              <p className="mt-1 text-xl font-semibold">{weeks}</p>
            </>
          ) : (
            <p className="mt-2 text-lg font-semibold">Pilih layanan untuk melihat kisaran biaya.</p>
          )}
        </div>
        <p className="mt-6 text-xs leading-relaxed opacity-70">
          Angka ini estimasi awal, bukan penawaran resmi. Biaya final kami susun setelah sesi discovery singkat, berdasarkan
          scope yang disepakati.
        </p>
        {estimate && price && weeks && (
          <ButtonLink
            href={contactHref(input, estimate, summaryText(input, price, weeks))}
            variant="accent"
            size="lg"
            className="mt-6 w-full"
            onClick={() => trackEvent("Estimate Sent", { services: selected.join(","), max: estimate.price[1] })}
          >
            Kirim Brief Ini
          </ButtonLink>
        )}
      </aside>
    </div>
  );
}
