import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

type NeoButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "accent" | "secondary" | "outline";
  className?: string;
  ariaLabel?: string;
};

const variants = {
  accent: "bg-[var(--neo-accent)] text-black",
  secondary: "bg-[var(--neo-secondary)] text-black",
  outline: "bg-white text-black",
};

export function NeoButton({
  href,
  children,
  variant = "accent",
  className,
  ariaLabel,
}: NeoButtonProps) {
  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className={cn("neo-button", variants[variant], className)}
    >
      <span>{children}</span>
      <span aria-hidden="true" className="text-xl leading-none">
        →
      </span>
    </Link>
  );
}
