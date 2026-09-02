import type { Metadata } from "next";
import Link from "next/link";
import { references } from "@/content/references";
import { services } from "@/content/services";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { CTASection } from "@/components/site/cta-section";
import { JsonLd } from "@/components/site/jsonld";
import { PageHeader } from "@/components/site/page-header";
import { ReferenceGallery } from "@/components/site/reference-gallery";
import { Section } from "@/components/site/section";

export const metadata: Metadata = pageMetadata({
  title: "Reference | Vodoinstalatér a topenář Znojmo, Michal Kurty",
  description:
    "Ukázky hotových zakázek ze Znojma a okolí. Rozvody vody, výměny kotlů, údržba tepelných čerpadel a opravy topení.",
  path: "/reference",
});

const crumbs = [
  { name: "Úvod", path: "/" },
  { name: "Reference", path: "/reference" },
];

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />

      <PageHeader
        crumbs={crumbs}
        label="Reference"
        title="Hotové zakázky ze Znojma"
        lead="Typy práce, které dělám nejčastěji. Fotografie z vlastních realizací doplním, jakmile je budu mít připravené."
      />

      <Section tone="light">
        <div className="mb-10 border-l-2 border-copper bg-white p-5 text-[15px] leading-relaxed text-ink/70">
          <span className="spec-label block text-copper-deep">Poznámka k demu</span>
          <p className="mt-2">
            [PLACEHOLDER — vyžádat fotky z realizací]. Původní web používá
            fotobanku, proto tu zatím nejsou žádné snímky vydávané za vlastní
            práci. Struktura galerie počítá s tím, že se fotky doplní bez zásahu
            do kódu.
          </p>
        </div>

        <h2 className="mb-8 font-display text-2xl font-bold tracking-tight sm:text-3xl">
          Ukázky zakázek
        </h2>
        <ReferenceGallery items={references} />

        <div className="mt-14 border-t border-ink/10 pt-10">
          <h2 className="spec-label text-ink/65">Podle typu práce</h2>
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
        title="Chcete něco podobného?"
        text="Popište, co máte za sebou a co potřebujete vyřešit. Ozvu se s tím, jak by to šlo udělat."
      />
    </>
  );
}
