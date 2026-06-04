import { cn } from "@/lib/utils";

/** The Mother Codes sprout mark. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 40"
      className={cn("h-8 w-auto", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M24 38 V20" />
      <path d="M24 24 C24 16 18 12 8 12 C8 20 14 24 24 24 Z" />
      <path d="M24 24 C24 16 30 12 40 12 C40 20 34 24 24 24 Z" />
      <path d="M24 20 C24 14 21 10 24 4 C27 10 24 14 24 20 Z" />
    </svg>
  );
}
