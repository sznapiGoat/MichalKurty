import type { Metadata } from "next";
import Link from "next/link";
import { pricing } from "@/content/pricing";
import { services } from "@/content/services";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { CTASection } from "@/components/site/cta-section";
import { JsonLd } from "@/components/site/jsonld";
import { PageHeader } from "@/components/site/page-header";
import { PricingTable } from "@/components/site/pricing-table";
import { Section } from "@/components/site/section";
import { WhatsAppCTA } from "@/components/site/whatsapp-cta";

export const metadata: Metadata = pageMetadata({
  title: "Ceník | Vodoinstalatér a topenář Znojmo, Michal Kurty",
  description:
    "Orientační ceník vodoinstalatérských a topenářských prací ve Znojmě. Výjezd, hodinová sazba, servis kotlů a tepelných čerpadel.",
  path: "/cenik",
});

const crumbs = [
  { name: "Úvod", path: "/" },
  { name: "Ceník", path: "/cenik" },
];

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />

      <PageHeader
        crumbs={crumbs}
        label="Ceník"
        title="Ceník prací ve Znojmě"
        lead="Orientační sazby za běžné úkony. Konečnou cenu vám řeknu po prohlídce na místě, protože rozsah práce se u dvou stejně znějících zakázek často liší."
      />

      <Section tone="paper">
        <div className="mb-12 max-w-3xl border-l-2 border-copper bg-mist p-5">
          <span className="spec-label block text-copper-deep">
            [PLACEHOLDER PRICING]
          </span>
          <p className="mt-2 text-[15px] leading-relaxed text-ink/70">
            Původní web žádné ceny neuvádí. Sazby v tabulce nejsou vymyšlené,
            ale prázdné. Struktura je hotová, stačí doplnit čísla, jakmile je
            klient potvrdí.
          </p>
        </div>

        <div className="max-w-3xl">
          <PricingTable groups={pricing} />
        </div>

        <div className="mt-14 max-w-3xl space-y-6">
          <div className="border-t border-ink/10 pt-8 text-[15px] leading-relaxed text-ink/70">
            <h2 className="font-display text-xl font-bold tracking-tight text-ink">
              Jak se cena počítá
            </h2>
            <p className="mt-3">
              U menších oprav platíte výjezd a odpracovaný čas. U větších
              zakázek, jako jsou nové rozvody nebo výměna kotle, vám dám cenu
              dopředu podle prohlídky. Materiál se účtuje zvlášť a vždycky vám
              ukážu, co jsem nakoupil.
            </p>
            <p className="mt-3">
              Cena za výjezd mimo Znojmo se řídí vzdáleností. Přesný dojezd je
              potřeba potvrdit: {" "}
              <span className="font-mono text-[13px] text-copper-deep">
                [PLACEHOLDER — potvrdit s klientem přesný dojezd]
              </span>
              .
            </p>
          </div>

          <WhatsAppCTA text="Nevíte, do které položky vaše práce spadá? Pošlete fotku a napíšu vám odhad." />

          <div className="border-t border-ink/10 pt-8">
            <h2 className="spec-label text-ink/65">Ceny podle služby</h2>
            <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/${s.slug}`}
                    className="font-display text-lg font-bold tracking-tight hover:text-copper-deep"
                  >
                    {s.nav}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/reference"
                  className="font-display text-lg font-bold tracking-tight hover:text-copper-deep"
                >
                  Reference
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </Section>

      <CTASection
        title="Chcete konkrétní cenu?"
        text="Zavolejte nebo napište. U jednodušších věcí vám cenu řeknu rovnou po telefonu."
      />
    </>
  );
}
