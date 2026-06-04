import { cn } from "@/lib/utils";
import { ImageIcon } from "lucide-react";

interface ImagePlaceholderProps {
  label?: string;
  ratio?: string; // e.g. "4 / 5", "16 / 9"
  className?: string;
  rounded?: boolean;
  tone?: "sand" | "taupe" | "sage";
}

/**
 * On-brand placeholder for photography the client will provide.
 * Swap each instance for a real <img> once final golden-hour photos arrive.
 */
export function ImagePlaceholder({
  label = "Your photograph",
  ratio = "4 / 5",
  className,
  rounded = true,
  tone = "sand",
}: ImagePlaceholderProps) {
  const toneClass =
    tone === "taupe"
      ? "from-taupe/70 to-sand-deep"
      : tone === "sage"
        ? "from-sage/45 to-sand-deep/80"
        : "from-sand-deep to-sand";

  return (
    <div
      role="img"
      aria-label={label}
      style={{ aspectRatio: ratio }}
      className={cn(
        "relative flex w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br text-center",
        toneClass,
        rounded && "rounded-sm",
        className,
      )}
    >
      <ImageIcon
        className="mb-3 h-6 w-6 text-charcoal/35"
        strokeWidth={1.2}
        aria-hidden="true"
      />
      <span className="px-6 font-sans text-[0.7rem] uppercase tracking-luxe text-charcoal/55">
        {label}
      </span>
    </div>
  );
}
