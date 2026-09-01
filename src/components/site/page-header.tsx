import Link from "next/link";
import type { Crumb } from "@/lib/seo";

export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Drobečková navigace">
      <ol className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-mist-600">
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={c.path} className="flex items-center gap-2">
              {last ? (
                <span className="text-copper" aria-current="page">
                  {c.name}
                </span>
              ) : (
                <Link href={c.path} className="hover:text-mist">
                  {c.name}
                </Link>
              )}
              {!last && <span aria-hidden>/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function PageHeader({
  crumbs,
  label,
  title,
  lead,
}: {
  crumbs: Crumb[];
  label: string;
  title: string;
  lead?: string;
}) {
  return (
    <section className="border-b border-white/10 bg-ink text-mist">
      <div className="container py-12 lg:py-16">
        <Breadcrumbs crumbs={crumbs} />
        <p className="spec-label mt-8 text-copper">{label}</p>
        <h1 className="mt-4 max-w-3xl break-words font-display text-[2rem] font-extrabold text-white display-tight sm:text-[2.9rem] md:text-5xl lg:text-[3.5rem]">
          {title}
        </h1>
        {lead && (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist-400">{lead}</p>
        )}
      </div>
    </section>
  );
}
