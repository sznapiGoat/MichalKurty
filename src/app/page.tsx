import Link from "next/link";
import type { Metadata } from "next";
import { services } from "@/content/services";
import { references } from "@/content/references";
import { breadcrumbJsonLd, localBusinessJsonLd, pageMetadata } from "@/lib/seo";
import { CTASection } from "@/components/site/cta-section";
import { Hero } from "@/components/site/hero";
import { JsonLd } from "@/components/site/jsonld";
import { ReferenceGallery } from "@/components/site/reference-gallery";
import { Reveal } from "@/components/site/reveal";
import { Section, SectionHead } from "@/components/site/section";
import { ServiceCard } from "@/components/site/service-card";
import { TrustSection } from "@/components/site/trust-section";

export const metadata: Metadata = pageMetadata({
  title: "Vodoinstalatér a topenář Znojmo | Michal Kurty",
  description:
    "Vodoinstalace, topení, servis kotlů a tepelných čerpadel ve Znojmě. Pracuju sám, telefon zvedám já. Volejte 608 671 306 nebo pište na WhatsApp.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          localBusinessJsonLd,
          breadcrumbJsonLd([{ name: "Úvod", path: "/" }]),
        ]}
      />

      <Hero />

      <Section id="sluzby" tone="light">
        <SectionHead
          title="Voda, teplo a to, co je spojuje"
          lead="Tři okruhy práce, které spolu v každém domě souvisí. Když se řeší jeden, obvykle se narazí i na druhý."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={i * 0.06} className="h-full">
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </Section>

      <TrustSection />

      <Section tone="light">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead
            title="Co mám za sebou"
            lead="Ukázky typických zakázek ze Znojma a okolí. Od výměny starých rozvodů po údržbu tepelného čerpadla."
          />
          <Link
            href="/reference"
            className="font-mono text-[12px] uppercase tracking-[0.14em] text-copper-deep hover:text-copper"
          >
            Všechny reference /
          </Link>
        </div>
        <div className="mt-12">
          <ReferenceGallery items={references.slice(0, 3)} />
        </div>
      </Section>

      <CTASection />
    </>
  );
}
