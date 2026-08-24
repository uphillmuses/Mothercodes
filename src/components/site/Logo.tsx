import { cn } from "@/lib/utils";

/** The Mother Codes mark — two rising leaves beneath a single seed. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 80"
      className={cn("h-8 w-auto", className)}
      fill="currentColor"
      aria-hidden="true"
    >
      <circle cx="50" cy="10" r="9" />
      <path d="M50 77 C34 58 14 50 4 24 C24 29 44 47 50 77 Z" />
      <path d="M50 77 C66 58 86 50 96 24 C76 29 56 47 50 77 Z" />
    </svg>
  );
}
