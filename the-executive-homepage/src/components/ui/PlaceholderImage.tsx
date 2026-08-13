import { cn } from "@/lib/utils";

interface PlaceholderImageProps {
  label: string;
  className?: string;
  tone?: "ivory" | "deep";
  ratio?: string;
}

/**
 * A clearly labeled stand-in for commissioned photography.
 * Deliberately editorial rather than "broken image" in style, so the
 * composition reads correctly before real photography is dropped in.
 */
export function PlaceholderImage({
  label,
  className,
  tone = "ivory",
  ratio,
}: PlaceholderImageProps) {
  const isDeep = tone === "deep";

  return (
    <div
      className={cn(
        "relative flex h-full w-full flex-col justify-end overflow-hidden",
        isDeep ? "bg-[#221f19]" : "bg-[#e4ddcc]",
        className,
      )}
      style={ratio ? { aspectRatio: ratio } : undefined}
    >
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.35]"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`diag-${label.length}`} width="14" height="14" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="14" stroke={isDeep ? "#3a362c" : "#c9c0a9"} strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#diag-${label.length})`} />
      </svg>

      <div
        className={cn(
          "relative m-3 flex items-start justify-between gap-3 border px-3 py-2 sm:m-4",
          isDeep ? "border-white/15 bg-black/20" : "border-black/10 bg-white/40",
        )}
      >
        <span
          className={cn(
            "eyebrow !text-[10px] leading-snug",
            isDeep ? "!text-white/50" : "!text-[var(--color-ink-45)]",
          )}
        >
          Placeholder — {label}
        </span>
      </div>
    </div>
  );
}
