import Link from "next/link";
import { LogoMark } from "@/components/logo";

/** Badge bulat dengan teks melingkar. Berhenti berputar saat reduced motion (lihat globals.css). */
export function RotatingBadge({ href = "/contact" }: { href?: string }) {
  return (
    <Link
      href={href}
      aria-label="Diskusikan proyek Anda"
      className="relative grid size-28 place-items-center rounded-full bg-ink text-on-ink transition hover:scale-105 motion-reduce:hover:scale-100 md:size-36"
    >
      <svg viewBox="0 0 100 100" className="animate-spin-slow absolute inset-0 size-full" aria-hidden="true">
        <defs>
          <path id="badge-circle" d="M50 50 m-36 0 a36 36 0 1 1 72 0 a36 36 0 1 1 -72 0" />
        </defs>
        <text fill="currentColor" fontSize="9.5" letterSpacing="2.4">
          <textPath href="#badge-circle">LET&apos;S TALK · HM LAB STUDIO ·</textPath>
        </text>
      </svg>
      <LogoMark className="w-9 md:w-11" />
    </Link>
  );
}
