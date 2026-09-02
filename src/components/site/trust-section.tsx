import Link from "next/link";
import { site, fullAddress } from "@/lib/site";
import { Reveal } from "./reveal";
import { Signature } from "./signature";

const facts = [
  { label: "Živnostník", value: site.name, note: `IČO ${site.ico}` },
  { label: "Sídlo", value: "Znojmo", note: fullAddress },
  { label: "Dojezd", value: site.serviceArea, note: site.serviceAreaNote },
];

export function TrustSection() {
  return (
    <section className="bg-white text-ink">
      <div className="container grid gap-14 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:py-24">
        <Reveal>
          <p className="spec-label text-copper-deep">Kdo přijede</p>
          <blockquote className="mt-6 border-l-2 border-copper pl-6">
            <p className="font-display text-2xl font-semibold leading-[1.25] tracking-tight sm:text-[2rem]">
              „Věřím, že kvalitně odvedená práce není cíl, ale standard.
              Moje profesionalita je vaše spokojenost.“
            </p>
          </blockquote>
          <div className="prose-copy mt-8 max-w-xl text-ink/75">
            <p>
              Jsem Michal Kurty a pracuju sám. Není tu žádná centrála ani
              dispečink. Telefon zvedám já, na místo přijedu já a práci odvedu
              taky já. Znamená to, že si domluvíte termín s tím samým člověkem,
              který vám pak bude bourat v koupelně.
            </p>
            <p>
              Dělám vodoinstalace, topení, kotle a tepelná čerpadla ve Znojmě.
              Mám to blízko, takže když voláte kvůli havárii, obvykle nejedu
              přes půl kraje.
            </p>
          </div>
          <Signature className="mt-8" />

          <Link
            href="/o-nas"
            className="mt-8 inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.14em] text-copper-deep hover:text-copper"
          >
            Víc o mně
            <span aria-hidden>/</span>
          </Link>
        </Reveal>

        <Reveal delay={0.08}>
          <dl className="divide-y divide-ink/10 border-y border-ink/10">
            {facts.map((f) => (
              <div key={f.label} className="grid grid-cols-[100px_1fr] gap-6 py-6">
                <dt className="spec-label pt-1 text-ink/65">{f.label}</dt>
                <dd>
                  <span className="block font-display text-lg font-bold tracking-tight">
                    {f.value}
                  </span>
                  <span className="mt-1 block text-[14px] text-ink/60">{f.note}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
