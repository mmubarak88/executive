import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "ghost-light";
  className?: string;
}

const base =
  "inline-flex items-center gap-2.5 whitespace-nowrap px-6 py-3.5 text-sm font-medium tracking-wide transition-colors duration-300 ease-out";

const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary: "bg-[var(--color-ink)] text-[var(--color-ivory)] hover:bg-[var(--color-deep)]",
  secondary:
    "border border-[var(--color-line-strong)] text-[var(--color-ink)] hover:border-[var(--color-ink)]",
  ghost:
    "px-0 py-0 border-b border-[var(--color-ink)] pb-1 text-[var(--color-ink)] hover:opacity-60",
  "ghost-light":
    "px-0 py-0 border-b border-white/60 pb-1 text-white hover:border-white hover:opacity-90",
};

export function Button({ href, children, variant = "primary", className }: ButtonProps) {
  return (
    <Link href={href} className={cn(base, variants[variant], className)}>
      {children}
    </Link>
  );
}
