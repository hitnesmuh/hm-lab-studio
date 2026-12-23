// Mark HITS — master vektor HM-Graphic (public/brand/hits-digital-studio-logo-mark-*.svg).
// Grid 660×740: tiang 220, palang 180 miring 20°, radius sudut luar 40 / dalam 18.
// Palang H naik ke kanan dan menyatu dengan tiang kanan; "titik" di atasnya membentuk ligatur "Hi".
export const HITS_MARK_BODY_PATH =
  "M0 40A40 40 0 0 1 40 0L180 0A40 40 0 0 1 220 40L220 294.3A18 18 0 0 0 244.2 311.2L606.3 179.4A40 40 0 0 1 660 217L660 700A40 40 0 0 1 620 740L480 740A40 40 0 0 1 440 700L440 445.6A18 18 0 0 0 415.8 428.7L231.8 495.7A18 18 0 0 0 220 512.6L220 700A40 40 0 0 1 180 740L40 740A40 40 0 0 1 0 700Z";
export const HITS_MARK_DOT_PATH =
  "M440 40A40 40 0 0 1 480 0L620 0A40 40 0 0 1 660 40L660 63.7A40 40 0 0 1 633.7 101.3L493.7 152.3A40 40 0 0 1 440 114.7Z";

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 660 740" className={className} aria-hidden="true" focusable="false">
      <path d={HITS_MARK_BODY_PATH} fill="currentColor" />
      <path d={HITS_MARK_DOT_PATH} fill="currentColor" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-6 w-auto md:h-7" />
      <span className="whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.18em] sm:tracking-[0.25em] md:text-xs">HITS Digital Studio</span>
    </span>
  );
}
