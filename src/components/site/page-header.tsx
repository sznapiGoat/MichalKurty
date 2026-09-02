import Image from "next/image";
import Link from "next/link";
import type { Crumb } from "@/lib/seo";

export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Drobečková navigace">
      <ol className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-mist-400">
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
  photo,
}: {
  crumbs: Crumb[];
  label: string;
  title: string;
  lead?: string;
  photo?: { src: string; alt: string };
}) {
  return (
    <section className="border-b border-white/10 bg-ink text-mist">
      <div className="container py-12 lg:py-16">
        <Breadcrumbs crumbs={crumbs} />
        <div
          className={
            photo
              ? "mt-8 grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14"
              : "mt-8"
          }
        >
          <div className="min-w-0">
            <p className="spec-label text-copper">{label}</p>
            <h1 className="mt-4 max-w-3xl break-words font-display text-[1.75rem] font-extrabold text-white display-tight sm:text-[2.9rem] md:text-5xl lg:text-[3rem] xl:text-[3.5rem]">
              {title}
            </h1>
            {lead && (
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist-400">
                {lead}
              </p>
            )}
          </div>
          {photo && (
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-white/10 lg:aspect-[5/4]">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
