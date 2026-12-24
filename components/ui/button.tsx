import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

const BASE =
  "inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-6 text-base font-semibold transition-colors duration-200";

const VARIANTS = {
  primary: "bg-bright text-white hover:bg-brand",
  dark: "bg-ink text-white hover:bg-brand",
  light: "bg-white text-bright hover:bg-mist hover:text-brand",
  outline: "border border-field bg-white text-ink hover:bg-mist/60 hover:text-brand",
  soft: "bg-mist text-brand hover:bg-brand hover:text-white",
  danger: "bg-bad-soft text-bad-ink hover:bg-bad hover:text-white",
};

export type ButtonVariant = keyof typeof VARIANTS;
type Shared = { variant?: ButtonVariant; className?: string; children: ReactNode };

export function ButtonLink({ href, variant = "primary", className = "", children }: Shared & { href: string }) {
  return (
    <Link href={href} className={`${BASE} ${VARIANTS[variant]} ${className}`}>
      {children}
    </Link>
  );
}

export function Button({ variant = "primary", className = "", children, type = "button", ...rest }: Shared & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      {...rest}
      className={`${BASE} ${VARIANTS[variant]} disabled:cursor-not-allowed disabled:bg-line disabled:text-muted aria-disabled:cursor-not-allowed aria-disabled:bg-line aria-disabled:text-muted ${className}`}
    >
      {children}
    </button>
  );
}
