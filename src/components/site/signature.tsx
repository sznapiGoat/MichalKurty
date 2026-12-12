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
        <a
          href={site.phoneHref}
          className={cn(
            "flex min-h-11 items-center font-mono text-[13px] tracking-[0.12em] underline-offset-4 hover:underline",
            tone === "dark" ? "text-mist-400" : "text-ink/65"
          )}
        >
          {site.phone}
        </a>
      </span>
    </div>
  );
}
