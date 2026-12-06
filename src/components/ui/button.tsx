import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "accent" | "secondary" | "ghost";
type Size = "md" | "lg";

const styles: Record<Variant, string> = {
  primary: "border-2 border-ink bg-ink text-on-ink hover:opacity-85",
  accent:
    "border-2 border-accent bg-accent text-on-accent shadow-[0_0_0_0_rgb(198_255_61/0.45)] hover:shadow-[0_0_0_6px_rgb(198_255_61/0.25)]",
  secondary: "border-2 border-ink text-ink hover:bg-ink hover:text-on-ink",
  ghost: "text-ink hover:underline underline-offset-4",
};

const sizes: Record<Size, string> = {
  md: "px-5 py-3 text-sm font-medium",
  lg: "px-6 py-4 text-base font-semibold md:text-lg",
};

const base =
  "group/btn inline-flex items-center justify-center gap-2 rounded-full transition duration-150 active:scale-[0.98] motion-reduce:active:scale-100 disabled:opacity-60";

export function Chevron({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  arrow = true,
  className = "",
  children,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; size?: Size; arrow?: boolean }) {
  return (
    <Link className={`${base} ${sizes[size]} ${styles[variant]} ${className}`} {...props}>
      {children}
      {arrow && (
        <Chevron
          className={`${size === "lg" ? "size-5" : "size-4"} transition-transform duration-200 group-hover/btn:translate-x-1 motion-reduce:transition-none`}
        />
      )}
    </Link>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ComponentProps<"button"> & { variant?: Variant; size?: Size }) {
  return <button className={`${base} ${sizes[size]} ${styles[variant]} ${className}`} {...props} />;
}
