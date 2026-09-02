import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/content/services";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site, fullAddress } from "@/lib/site";
import { CTASection } from "@/components/site/cta-section";
import { JsonLd } from "@/components/site/jsonld";
import { PageHeader } from "@/components/site/page-header";
import { Section, SectionHead } from "@/components/site/section";
import { Signature } from "@/components/site/signature";

export const metadata: Metadata = pageMetadata({
  title: "O mně | Michal Kurty, vodoinstalatér a topenář Znojmo",
  description:
    "Jsem Michal Kurty, vodoinstalatér a topenář ze Znojma. Pracuju sám, na IČO 22540482. Voda, topení, kotle a tepelná čerpadla.",
  path: "/o-nas",
});

const crumbs = [
  { name: "Úvod", path: "/" },
  { name: "O mně", path: "/o-nas" },
];

const why = [
  {
    title: "Mluvíte s tím, kdo pak přijede",
    text: "Nikdo vám nepředá kontakt dál. Domluva, cena i práce jde přes jednoho člověka, takže se cestou nic neztratí.",
  },
  {
    title: "Řeknu vám to dřív, než začnu",
    text: "Na místě si projdeme rozsah práce a odhad ceny. Nepustím se do bourání, dokud spolu nemáme jasno.",
  },
  {
    title: "Voda a teplo v jedněch rukou",
    text: "Rozvody, topení, kotel i tepelné čerpadlo spolu souvisí. Nemusíte shánět dvě různé firmy a dohlížet, aby si předaly práci.",
  },
];

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />

      <PageHeader
        crumbs={crumbs}
        label="O mně"
        title="Michal Kurty, jeden člověk za celou zakázkou"
        lead="Vodoinstalatér a topenář ze Znojma. Bez dispečinku, bez podřízených, kterým bych práci přehazoval."
      />

      <Section tone="paper">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_0.7fr] lg:gap-20">
          <div className="prose-copy max-w-2xl text-ink/80">
            <p>
              Jmenuju se Michal Kurty a dělám vodoinstalace, topení a servis
              kotlů ve Znojmě. Podnikám jako živnostník pod IČO {site.ico} se
              sídlem na adrese {fullAddress}. Pracuju sám, což znamená jednu
              nevýhodu a několik výhod. Nevýhodou je, že nemám tři party a
              nezvládnu přijet do hodiny na každý telefonát. Výhodou je všechno
              ostatní.
            </p>
            <p>
              Když mi zavoláte, mluvíte s člověkem, který pak práci opravdu
              odvede. Nikdo vám nepřepošle poptávku, nikdo vám nepošle technika,
              který o vaší domluvě nic neví, a nikdo vám na místě neřekne, že to
              kolega nadhodnotil. Cenu, termín i rozsah práce si domluvíme
              přímo, a přesně to pak platí.
            </p>
            <p>
              Beru zakázky od výměny baterie po kompletní rozvody v novostavbě.
              Nejvíc práce mi ale dává to, co je mezi tím: staré ocelové potrubí
              v panelácích, kotle, které dosloužily, a tepelná čerpadla, na
              která od instalace nikdo nesáhl. To jsou věci, kde se vyplatí
              hledat příčinu, ne jen vyměnit díl a jet dál.
            </p>
            <p>
              Věřím, že kvalitně odvedená práce není cíl, ale výchozí stav. Zní
              to jako fráze, ale v praxi to znamená jednoduchou věc: dělám
              rozvody tak, abych se k nim za dva roky nemusel vracet, a po sobě
              uklidím.
            </p>
            <p>
              Když zavoláte na číslo dole, zvedne ho ten člověk, který vám tohle
              píše. Když to nestihnu, jsem u zakázky a ozvu se zpátky.
            </p>
            <Signature className="mt-10" />
          </div>

          <aside>
            <div className="relative mb-10 aspect-[4/5] w-full overflow-hidden">
              <Image
                src="/fotky/prace-s-naradim.jpg"
                alt="Řemeslník v pracovních montérkách drží aku vrtačku, záběr od pasu nahoru"
                fill
                sizes="(max-width: 1024px) 100vw, 32vw"
                className="object-cover"
              />
            </div>
            <h2 className="spec-label text-ink/65">Údaje</h2>
            <dl className="mt-5 divide-y divide-ink/10 border-y border-ink/10 text-[15px]">
              <div className="py-4">
                <dt className="text-ink/65">Jméno</dt>
                <dd className="mt-1 font-medium">{site.name}</dd>
              </div>
              <div className="py-4">
                <dt className="text-ink/65">IČO</dt>
                <dd className="mt-1 font-mono">{site.ico}</dd>
              </div>
              <div className="py-4">
                <dt className="text-ink/65">Sídlo</dt>
                <dd className="mt-1 font-medium">{fullAddress}</dd>
              </div>
              <div className="py-4">
                <dt className="text-ink/65">Telefon</dt>
                <dd className="mt-1">
                  <a href={site.phoneHref} className="font-medium hover:text-copper-deep">
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-ink/65">Dojezd</dt>
                <dd className="mt-1 font-medium">{site.serviceArea}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </Section>

      <Section tone="light">
        <SectionHead label="Proč se mnou" title="Co z toho máte vy" />
        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {why.map((item) => (
            <li key={item.title} className="border-t-2 border-copper pt-5">
              <h3 className="font-display text-xl font-bold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/70">
                {item.text}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-14 border-t border-ink/10 pt-10">
          <h2 className="spec-label text-ink/65">Kam dál</h2>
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
                href="/cenik"
                className="font-display text-lg font-bold tracking-tight hover:text-copper-deep"
              >
                Ceník
              </Link>
            </li>
          </ul>
        </div>
      </Section>

      <CTASection
        title="Zavolejte a domluvíme se"
        text="Popište, co potřebujete. Když si nebudu jistý po telefonu, přijedu se podívat."
      />
    </>
  );
}
