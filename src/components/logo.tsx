// Monogram HM — master vektor HM-Graphic (public/brand/hm-lab-studio-logo-mark-*.svg).
// Grid 1464×740: potongan H 1:2 (26,57°), potongan M 20°, lebar potongan 189, radius sudut 40.
export const HM_MARK_PATH =
  "M0 40A40 40 0 0 1 40 0L218.3 0A40 40 0 0 1 254.1 57.9L154.4 257.1A40 40 0 0 0 190.2 315L289.8 315A40 40 0 0 0 325.6 292.9L460.9 22.1A40 40 0 0 1 496.7 0L1424 0A40 40 0 0 1 1464 40L1464 700A40 40 0 0 1 1424 740L1138.5 740A40 40 0 0 1 1100.9 686.3L1245.3 289.7A40 40 0 0 0 1207.7 236L1103.8 236A40 40 0 0 0 1066.2 262.3L902 713.7A40 40 0 0 1 864.4 740L752.7 740A40 40 0 0 1 715.1 686.3L859.5 289.7A40 40 0 0 0 821.9 236L718 236A40 40 0 0 0 680.4 262.3L516.2 713.7A40 40 0 0 1 478.6 740L379.7 740A40 40 0 0 1 343.9 682.1L443.5 482.9A40 40 0 0 0 407.7 425L308.2 425A40 40 0 0 0 272.4 447.1L137 717.9A40 40 0 0 1 101.2 740L40 740A40 40 0 0 1 0 700Z";

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1464 740" className={className} aria-hidden="true" focusable="false">
      <path d={HM_MARK_PATH} fill="currentColor" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark className="h-6 w-auto md:h-7" />
      <span className="text-[11px] font-semibold uppercase tracking-[0.3em] md:text-xs">HM Lab Studio</span>
    </span>
  );
}
