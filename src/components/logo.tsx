// Monogram HM di-trace ulang dari "Logo HM Color Name.png" (aproksimasi vektor).
// [TBD: ganti dengan SVG master dari HM-Graphic bila tersedia]
export const HM_MARK_PATH =
  "M35 0L196 0L227 50L138 230L170 281L259 281L411 20L444 0L1274 0Q1309 0 1309 35L1309 626Q1309 661 1274 661L1021 661L988 613L1110 257L1077 211L983 211L949 234L811 636L777 661L671 661L638 613L770 258L737 211L644 211L610 234L459 636L426 661L339 661L307 610L396 431L365 380L275 380L243 399L122 640L91 661L35 661Q0 661 0 626L0 35Q0 0 35 0Z";

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1309 661" className={className} aria-hidden="true" focusable="false">
      <path d={HM_MARK_PATH} fill="currentColor" stroke="currentColor" strokeWidth="12" strokeLinejoin="round" />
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
