import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface CTAProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  external?: boolean;
  variant?: "solid" | "outline" | "light";
  className?: string;
  type?: "button" | "submit";
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-sm px-8 py-3.5 font-sans text-[0.72rem] uppercase tracking-luxe transition-all duration-500 disabled:cursor-not-allowed disabled:opacity-60";

const variants = {
  solid: "bg-gold text-charcoal hover:bg-gold/85 shadow-[0_10px_30px_-12px_oklch(0.78_0.085_88/0.7)]",
  outline:
    "border border-charcoal/35 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-ivory",
  light:
    "border border-ivory/60 text-ivory hover:bg-ivory hover:text-charcoal backdrop-blur-[2px]",
};

export function CTA({
  children,
  href,
  onClick,
  external,
  variant = "solid",
  className,
  type = "button",
}: CTAProps) {
  const classes = cn(base, variants[variant], className);

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
