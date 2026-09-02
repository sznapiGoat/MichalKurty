import Link from "next/link";
import { Check } from "lucide-react";
import type { Service } from "@/content/services";
import { faqByService } from "@/content/faq";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";
import { CTASection } from "./cta-section";
import { Faq, faqJsonLd } from "./faq";
import { JsonLd } from "./jsonld";
import { PageHeader } from "./page-header";
import { Reveal } from "./reveal";
import { Section, SectionHead } from "./section";
import { WhatsAppCTA } from "./whatsapp-cta";

const crossLinks = [
  { href: "/cenik", label: "Ceník", text: "Orientační sazby za výjezd a běžné úkony." },
  { href: "/reference", label: "Reference", text: "Hotové zakázky ze Znojma a okolí." },
  { href: "/kontakt", label: "Kontakt", text: "Telefon, WhatsApp a adresa." },
];

export function ServicePageTemplate({ service }: { service: Service }) {
  const crumbs = [
    { name: "Úvod", path: "/" },
    { name: service.nav, path: `/${service.slug}` },
  ];
  const faq = faqByService[service.slug] ?? [];

  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({
            name: service.h1,
            description: service.description,
            path: `/${service.slug}`,
          }),
          breadcrumbJsonLd(crumbs),
          ...(faq.length ? [faqJsonLd(faq)] : []),
        ]}
      />

      <PageHeader
        crumbs={crumbs}
        label={service.card}
        title={service.h1}
        lead={service.lede}
        photo={service.photo}
      />

      <Section tone="paper">
        <div className="grid gap-14 lg:grid-cols-[1.35fr_0.65fr] lg:gap-20">
          <div className="prose-copy max-w-2xl text-ink/80">
            {service.body.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            {service.note && (
              <p className="mt-8 border-l-2 border-copper/50 pl-5 text-[15px] text-ink/60">
                {service.note}
              </p>
            )}
          </div>

          <aside className="lg:pt-2">
            <h2 className="spec-label text-ink/65">Co pod to spadá</h2>
            <ul className="mt-5 divide-y divide-ink/10 border-y border-ink/10">
              {service.scope.map((item) => (
                <li key={item} className="flex gap-3 py-3.5 text-[15px] text-ink/75">
                  <Check className="mt-1 size-4 shrink-0 text-copper" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>

        <div className="mt-14 max-w-4xl">
          <WhatsAppCTA />
        </div>
      </Section>

      <Section tone="light">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionHead label="Postup" title="Jak to proběhne" />
          <ol className="relative">
            <span
              aria-hidden
              className="absolute left-[7px] top-2 h-[calc(100%-2rem)] w-px bg-copper/40"
            />
            {service.steps.map((step) => (
              <li key={step.title} className="relative pb-9 pl-10 last:pb-0">
                <span
                  aria-hidden
                  className="absolute left-0 top-1.5 size-[15px] border-2 border-copper bg-mist"
                />
                <h3 className="font-display text-xl font-bold tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink/70">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16 border-t border-ink/10 pt-12">
          <h2 className="font-display text-2xl font-bold tracking-tight">
            {service.whyHeading}
          </h2>
          <ul className="mt-6 grid gap-6 md:grid-cols-3">
            {service.why.map((item) => (
              <li key={item} className="border-t-2 border-copper pt-4 text-[15px] leading-relaxed text-ink/75">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {faq.length > 0 && (
        <Section tone="paper">
          <Faq items={faq} />
        </Section>
      )}

      <Section tone="light" className="py-14 lg:py-16">
        <ul className="grid gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-3">
          {crossLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="group flex h-full flex-col bg-white p-6 transition-colors hover:bg-mist"
              >
                <span className="spec-label text-copper-deep">{link.label}</span>
                <span className="mt-3 text-[15px] leading-relaxed text-ink/70">
                  {link.text}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Reveal>
        <CTASection />
      </Reveal>
    </>
  );
}
