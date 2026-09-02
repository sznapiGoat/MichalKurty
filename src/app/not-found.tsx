import Link from "next/link";
import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { nav, site } from "@/lib/site";
import { LogoMark } from "@/components/site/logo";
import { WhatsAppIcon } from "@/components/site/whatsapp-icon";

export const metadata: Metadata = {
  title: "Stránka nenalezena | Michal Kurty",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="bg-ink text-mist">
      <div className="container flex min-h-[70vh] flex-col justify-center py-20">
        <LogoMark className="size-14 text-copper" />
        <p className="spec-label mt-8 text-copper">Chyba 404</p>
        <h1 className="mt-4 max-w-2xl font-display text-[2.25rem] font-extrabold text-white display-tight sm:text-5xl">
          Tahle větev nikam nevede
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-mist-400">
          Stránka, kterou hledáte, tu není. Buď jsem ji přesunul, nebo je v
          odkazu překlep. Zkuste to přes menu, nebo rovnou zavolejte.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a
            href={site.phoneHref}
            className="inline-flex h-14 items-center justify-center gap-3 bg-copper px-7 font-mono text-sm uppercase tracking-[0.14em] text-ink transition-colors hover:bg-copper-bright"
          >
            <Phone className="size-[18px]" aria-hidden />
            608 671 306
          </a>
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 items-center justify-center gap-3 border border-[#3FCC7B] px-7 font-mono text-sm uppercase tracking-[0.14em] text-[#3FCC7B] transition-colors hover:bg-[#15803D] hover:text-white"
          >
            <WhatsAppIcon className="size-[18px]" />
            WhatsApp
          </a>
        </div>

        <nav aria-label="Rozcestník" className="mt-14 border-t border-white/10 pt-8">
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            <li>
              <Link
                href="/"
                className="font-display text-lg font-bold tracking-tight text-white hover:text-copper"
              >
                Úvod
              </Link>
            </li>
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-display text-lg font-bold tracking-tight text-mist-400 hover:text-copper"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
