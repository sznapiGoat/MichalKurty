import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site, fullAddress } from "@/lib/site";
import { JsonLd } from "@/components/site/jsonld";
import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/site/section";
import { WhatsAppIcon } from "@/components/site/whatsapp-icon";

export const metadata: Metadata = pageMetadata({
  title: "Kontakt | Vodoinstalatér a topenář Znojmo, Michal Kurty",
  description:
    "Telefon 608 671 306, WhatsApp, e-mail a adresa. Michal Kurty, vodoinstalatér a topenář ve Znojmě, Aninská 8.",
  path: "/kontakt",
});

const crumbs = [
  { name: "Úvod", path: "/" },
  { name: "Kontakt", path: "/kontakt" },
];

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />

      <PageHeader
        crumbs={crumbs}
        label="Kontakt"
        title="Zavolejte, telefon zvedám já"
        lead="Nejrychlejší je telefon. Když se nedovoláte, jsem nejspíš pod umyvadlem, napište na WhatsApp a ozvu se hned, jak to půjde."
      />

      <Section tone="paper">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <h2 className="spec-label text-ink/40">Přímé spojení</h2>
            <ul className="mt-6 space-y-4">
              <li>
                <a
                  href={site.phoneHref}
                  className="flex items-center gap-5 border border-ink/10 bg-mist p-6 transition-colors hover:border-copper"
                >
                  <Phone className="size-6 shrink-0 text-copper-deep" aria-hidden />
                  <span>
                    <span className="spec-label block text-ink/40">Telefon</span>
                    <span className="mt-1 block font-display text-2xl font-bold tracking-tight">
                      {site.phone}
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-5 border border-[#1FA855]/35 bg-[#1FA855]/[0.06] p-6 transition-colors hover:border-[#1FA855]"
                >
                  <WhatsAppIcon className="size-6 shrink-0 text-[#178A45]" />
                  <span>
                    <span className="spec-label block text-ink/40">WhatsApp</span>
                    <span className="mt-1 block font-display text-2xl font-bold tracking-tight">
                      Poslat zprávu
                    </span>
                    <span className="mt-1 block text-[14px] text-ink/60">
                      Ideální na fotku závady.
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={site.emailHref}
                  className="flex items-center gap-5 border border-ink/10 bg-mist p-6 transition-colors hover:border-copper"
                >
                  <Mail className="size-6 shrink-0 text-copper-deep" aria-hidden />
                  <span className="min-w-0">
                    <span className="spec-label block text-ink/40">E-mail</span>
                    <span className="mt-1 block break-all font-display text-lg font-bold tracking-tight">
                      {site.email}
                    </span>
                  </span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="spec-label text-ink/40">Fakturační údaje</h2>
            <dl className="mt-6 divide-y divide-ink/10 border-y border-ink/10 text-[15px]">
              <div className="py-4">
                <dt className="text-ink/50">Jméno</dt>
                <dd className="mt-1 font-medium">{site.name}</dd>
              </div>
              <div className="py-4">
                <dt className="text-ink/50">Adresa</dt>
                <dd className="mt-1 flex items-start gap-2 font-medium">
                  <MapPin className="mt-1 size-4 shrink-0 text-copper" aria-hidden />
                  {fullAddress}
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-ink/50">IČO</dt>
                <dd className="mt-1 font-mono">{site.ico}</dd>
              </div>
              <div className="py-4">
                <dt className="text-ink/50">Dojezd</dt>
                <dd className="mt-1 text-ink/70">{site.serviceArea}</dd>
              </div>
              <div className="py-4">
                <dt className="text-ink/50">Kdy volat</dt>
                <dd className="mt-1 text-ink/70">
                  [PLACEHOLDER — potvrdit pracovní dobu a dostupnost o víkendech]
                </dd>
              </div>
            </dl>

            <p className="mt-8 border-l-2 border-copper pl-5 text-[15px] leading-relaxed text-ink/70">
              Demo zatím nemá kontaktní formulář. U živnostníka, kterému lidé
              volají přímo z výsledků vyhledávání, je formulář obvykle třetí
              nejpoužívanější cesta. Doplnit se dá kdykoliv.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
