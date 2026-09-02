import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Typographic sign-off under a first person statement. Deliberately not a
 * faked handwritten autograph: the point is to put a name to the words,
 * not to forge a signature.
 */
export function Signature({
  tone = "light",
  className,
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-4", className)}>
      <span
        aria-hidden
        className={cn("h-px w-10 shrink-0", tone === "dark" ? "bg-copper" : "bg-copper-deep")}
      />
      <span>
        <span
          className={cn(
            "block font-display text-xl font-bold tracking-tight",
            tone === "dark" ? "text-white" : "text-ink"
          )}
        >
          {site.name}
        </span>
        <span
          className={cn(
            "mt-1 block font-mono text-[11px] uppercase tracking-[0.18em]",
            tone === "dark" ? "text-mist-400" : "text-ink/65"
          )}
        >
          {site.phone}
        </span>
      </span>
    </div>
  );
}
