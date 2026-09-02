import Link from "next/link";
import { ArrowUpRight, Droplets, Flame, Wind } from "lucide-react";
import type { Service } from "@/content/services";

const icons = {
  vodoinstalace: Droplets,
  "topeni-a-kotle": Flame,
  "tepelna-cerpadla": Wind,
} as const;

export function ServiceCard({ service }: { service: Service }) {
  const Icon = icons[service.slug as keyof typeof icons] ?? Droplets;

  return (
    <Link
      href={`/${service.slug}`}
      className="group relative flex h-full flex-col border border-ink/10 bg-white p-7 transition-colors hover:border-ink/25 lg:p-8"
    >
      {/* the copper run extends across the card on hover */}
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-[3px] w-10 bg-copper transition-[width] duration-500 ease-out group-hover:w-full"
      />

      <span className="flex items-center justify-between">
        <Icon className="size-7 text-copper-deep" aria-hidden strokeWidth={1.5} />
        <span className="spec-label text-ink/60">{service.card}</span>
      </span>

      <h3 className="mt-7 font-display text-2xl font-bold tracking-tight">
        {service.nav}
      </h3>
      <p className="mt-3 text-[15px] leading-relaxed text-ink/70">{service.cardText}</p>

      <ul className="mt-6 space-y-2 border-t border-ink/10 pt-5 text-[14px] text-ink/60">
        {service.scope.slice(0, 3).map((item) => (
          <li key={item} className="flex gap-3">
            <span aria-hidden className="mt-2 h-px w-3 shrink-0 bg-copper" />
            {item}
          </li>
        ))}
      </ul>

      <span className="mt-auto inline-flex items-center gap-2 pt-7 font-mono text-[12px] uppercase tracking-[0.14em] text-copper-deep">
        Detail služby
        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
      </span>
    </Link>
  );
}
