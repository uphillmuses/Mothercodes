import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";
import React, { type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: React.ElementType;
}

/** Wraps content in a gentle fade-and-rise as it scrolls into view. */
export function Reveal({ children, className, delay = 0, as }: RevealProps) {
  const { ref, visible } = useReveal<HTMLElement>();
  const Tag = (as ?? "div") as React.ElementType;

  return (
    <Tag
      ref={ref as never}
      className={cn("reveal", visible && "is-visible", className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
