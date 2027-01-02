import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { whatsappLink } from "@/lib/site";
import { lp, type Locale } from "@/i18n/config";
import { ui } from "@/i18n/ui";

export function CtaBanner({
  locale = "id",
  title = ui[locale].cta.title,
  description = ui[locale].cta.description,
  href = "/contact",
  whatsappText,
}: {
  locale?: Locale;
  title?: string;
  description?: string;
  /** Tujuan tombol utama, mis. /contact?layanan=website-development#form-inquiry. */
  href?: string;
  /** Bila diisi, tampil tombol WhatsApp kedua dengan pesan pembuka ini. */
  whatsappText?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="mx-auto max-w-[1240px] px-4 md:px-6 xl:px-0">
      <Reveal
        variant="scale"
        className="relative flex flex-col gap-8 overflow-hidden rounded-[28px] border border-white/10 bg-[#0A0E1A] p-6 text-[#FFFFFF] md:flex-row md:items-center md:gap-10 md:p-14"
      >
        {/* Cahaya aksen + motif garis miring (identitas brand). */}
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full glow [--glow:30%]" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-[0.07] [background:repeating-linear-gradient(110deg,currentColor_0_2px,transparent_2px_28px)]"
        />
        <div className="relative flex-1">
          <h2 id="cta-title" className="display text-2xl font-bold md:text-4xl md:leading-[1.3]">
            {title}
          </h2>
          <p className="mt-3 text-[#FFFFFF]/75">{description}</p>
        </div>
        <div className="relative flex shrink-0 flex-col gap-2 sm:flex-row sm:items-center md:flex-col md:items-stretch lg:flex-row lg:items-center">
          <ButtonLink href={lp(locale, href)} size="lg" variant="accent">
            {ui[locale].cta.primary}
          </ButtonLink>
          {whatsappText && (
            <ButtonLink
              href={whatsappLink(whatsappText)}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              variant="ghost"
              className="!text-[#FFFFFF]"
            >
              {ui[locale].cta.whatsapp}
            </ButtonLink>
          )}
        </div>
      </Reveal>
    </section>
  );
}
