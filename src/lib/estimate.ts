import { addOns, extraServiceWeeks, rush, tiers, type Range } from "@/content/pricing";
import { budgetOptions, serviceOptions } from "@/lib/inquiry/options";
import { lp, type Locale } from "@/i18n/config";

export type ServiceSlug = (typeof serviceOptions)[number];

export type EstimateInput = {
  /** Layanan terpilih beserta id tier-nya. */
  services: Partial<Record<ServiceSlug, string>>;
  addOns: string[];
  rush: boolean;
};

export type Estimate = { price: Range; weeks: Range };

const roundPrice = (n: number) => (n < 20 ? Math.round(n * 2) / 2 : Math.round(n));

/** Add-on hanya dihitung bila salah satu layanan terkaitnya dipilih. */
export function activeAddOns(input: EstimateInput) {
  const picked = Object.keys(input.services) as ServiceSlug[];
  return addOns.filter((a) => input.addOns.includes(a.id) && a.services.some((s) => picked.includes(s)));
}

export function computeEstimate(input: EstimateInput): Estimate | null {
  const chosen = (Object.entries(input.services) as [ServiceSlug, string][])
    .map(([slug, tierId]) => ({ slug, tier: tiers[slug]?.find((t) => t.id === tierId) }))
    .filter((c): c is { slug: ServiceSlug; tier: NonNullable<typeof c.tier> } => !!c.tier);
  if (!chosen.length) return null;

  let min = 0;
  let max = 0;
  for (const { tier } of chosen) {
    min += tier.price[0];
    max += tier.price[1];
  }

  for (const a of activeAddOns(input)) {
    if ("percent" in a.price) {
      // Persentase dari subtotal layanan yang terkait dengan add-on ini.
      const base = chosen.filter((c) => a.services.includes(c.slug));
      min += (base.reduce((s, c) => s + c.tier.price[0], 0) * a.price.percent) / 100;
      max += (base.reduce((s, c) => s + c.tier.price[1], 0) * a.price.percent) / 100;
    } else {
      min += a.price[0];
      max += a.price[1];
    }
  }

  const extra = (chosen.length - 1) * extraServiceWeeks;
  let wMin = Math.max(...chosen.map((c) => c.tier.weeks[0])) + extra;
  let wMax = Math.max(...chosen.map((c) => c.tier.weeks[1])) + extra;

  if (input.rush) {
    min *= 1 + rush.costPercent / 100;
    max *= 1 + rush.costPercent / 100;
    wMin *= rush.weeksFactor;
    wMax *= rush.weeksFactor;
  }

  return {
    price: [roundPrice(min), roundPrice(max)],
    weeks: [Math.max(1, Math.round(wMin)), Math.max(1, Math.round(wMax))],
  };
}

const juta = (n: number, locale: Locale) => n.toLocaleString(locale === "en" ? "en-US" : "id-ID", { maximumFractionDigits: 1 });

/** "Rp11,5–24 juta" / "IDR 11.5–24 million". */
export function formatPrice([min, max]: Range, locale: Locale = "id") {
  return locale === "en"
    ? `IDR ${juta(min, locale)}–${juta(max, locale)} million`
    : `Rp${juta(min, locale)}–${juta(max, locale)} juta`;
}

export function formatWeeks([min, max]: Range, locale: Locale = "id") {
  const unit = locale === "en" ? (max === 1 ? "week" : "weeks") : "minggu";
  return min === max ? `${min} ${unit}` : `${min}–${max} ${unit}`;
}

/** Kisaran anggaran di form kontak yang paling cocok dengan nilai tengah estimasi. */
export function budgetBucket([min, max]: Range): (typeof budgetOptions)[number] {
  const mid = (min + max) / 2;
  if (mid < 10) return "<10 juta";
  if (mid <= 50) return "Rp10–50 juta";
  return "> Rp50 juta";
}

/** Link ke form kontak dengan layanan, anggaran, dan ringkasan estimasi sudah terisi. */
export function contactHref(input: EstimateInput, estimate: Estimate, summary: string, locale: Locale = "id") {
  const params = new URLSearchParams({
    layanan: Object.keys(input.services).join(","),
    anggaran: budgetBucket(estimate.price),
    pesan: summary,
  });
  return lp(locale, `/contact?${params.toString()}#form-inquiry`);
}
