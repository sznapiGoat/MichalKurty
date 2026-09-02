import Link from "next/link";
import { ArrowDown, Phone } from "lucide-react";
import { site, fullAddress } from "@/lib/site";
import { PipeSchematic } from "./pipe-schematic";
import { WhatsAppIcon } from "./whatsapp-icon";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink text-mist">
      <div className="container relative grid items-center gap-14 py-16 lg:grid-cols-[1.3fr_0.7fr] lg:gap-8 lg:py-24">
        <div className="min-w-0 max-w-2xl lg:max-w-3xl">
          <p className="spec-label text-copper">
            Znojmo · {fullAddress.split(",")[0]} · IČO {site.ico}
          </p>

          <h1 className="mt-6 break-words font-display text-[1.7rem] font-extrabold text-white display-tight sm:text-[2.9rem] md:text-[3.5rem] lg:text-[3.25rem] xl:text-[3.9rem]">
            Vodoinstalatér a topenář{" "}
            <span className="text-copper">ve Znojmě</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-mist-400">
            Rozvody vody, opravy topení, montáž a servis kotlů na plyn i tuhá
            paliva, údržba tepelných čerpadel. Přijedu se podívat, řeknu vám, co
            se bude dělat, a udělám to sám.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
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
              Napsat na WhatsApp
            </a>
          </div>

          <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-mist-400">
            Dojezd: {site.serviceArea}. {site.serviceAreaNote}
          </p>

          <Link
            href="#sluzby"
            className="mt-12 inline-flex items-center gap-3 text-sm text-mist-400 transition-colors hover:text-copper"
          >
            <ArrowDown className="size-4" aria-hidden />
            Co dělám
          </Link>
        </div>

        <PipeSchematic className="hidden h-[460px] w-full max-w-[360px] justify-self-end lg:block" />
      </div>
    </section>
  );
}
