import { cn } from "@/lib/utils";

interface PhotoProps {
  src: string;
  alt: string;
  ratio?: string; // e.g. "4 / 5", "1 / 1"
  className?: string;
  rounded?: boolean;
  priority?: boolean;
  position?: string; // object-position
}

/** Real photography, cropped to a ratio with a warm placeholder tone underneath. */
export function Photo({
  src,
  alt,
  ratio = "4 / 5",
  className,
  rounded = true,
  priority = false,
  position = "center",
}: PhotoProps) {
  return (
    <div
      style={{ aspectRatio: ratio }}
      className={cn(
        "relative w-full overflow-hidden bg-sand-deep",
        rounded && "rounded-sm",
        className,
      )}
    >
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        style={{ objectPosition: position }}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
