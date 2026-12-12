import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Section({
  children,
  className,
  tone = "light",
  id,
}: {
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark" | "paper";
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "py-16 lg:py-24",
        tone === "dark" && "bg-ink text-mist",
        tone === "light" && "bg-mist text-ink",
        tone === "paper" && "bg-white text-ink",
        className
      )}
    >
      <div className="container">{children}</div>
    </section>
  );
}

export function SectionHead({
  label,
  title,
  lead,
  tone = "light",
  className,
}: {
  label?: string;
  title: string;
  lead?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {label ? (
        <p className={cn("spec-label", tone === "dark" ? "text-copper" : "text-copper-deep")}>
        {label}
      </p>
      ) : null}
      <h2
        className={cn(
          "mt-4 font-display text-3xl font-bold display-tight sm:text-4xl lg:text-[2.75rem]",
          tone === "dark" ? "text-white" : "text-ink"
        )}
      >
        {title}
      </h2>
      {lead && (
        <p
          className={cn(
            "mt-5 text-[1.0625rem] leading-relaxed",
            tone === "dark" ? "text-mist-400" : "text-ink/70"
          )}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
