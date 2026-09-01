import type { Metadata } from "next";
import { site, fullAddress } from "./site";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
};

export function pageMetadata({ title, description, path }: PageMetaInput): Metadata {
  const url = `${site.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "cs_CZ",
      siteName: `${site.name} | ${site.role}`,
      title,
      description,
      url,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: site.street,
  addressLocality: site.city,
  postalCode: site.postalCode,
  addressCountry: site.country,
};

/** LocalBusiness with the two trade-specific subtypes this business actually covers. */
export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "Plumber", "HVACBusiness"],
  "@id": `${site.url}#business`,
  name: `${site.name} | ${site.role}`,
  description:
    "Vodoinstalatér a topenář ve Znojmě. Rozvody vody, opravy a montáž topných systémů, servis plynových kotlů i kotlů na tuhá paliva a údržba tepelných čerpadel.",
  url: site.url,
  telephone: site.phone,
  email: site.email,
  address: postalAddress,
  // Radius is contradictory on the current site; kept as a flagged placeholder.
  areaServed: [{ "@type": "City", name: "Znojmo" }],
  identifier: { "@type": "PropertyValue", name: "IČO", value: site.ico },
  vatID: undefined,
  founder: { "@type": "Person", name: site.name },
  priceRange: "$$",
  knowsLanguage: "cs",
};

export function serviceJsonLd(input: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    serviceType: input.name,
    url: `${site.url}${input.path}`,
    provider: {
      "@type": "LocalBusiness",
      "@id": `${site.url}#business`,
      name: `${site.name} | ${site.role}`,
      telephone: site.phone,
      address: postalAddress,
    },
    areaServed: { "@type": "City", name: "Znojmo" },
    availableChannel: {
      "@type": "ServiceChannel",
      servicePhone: { "@type": "ContactPoint", telephone: site.phone },
      serviceUrl: `${site.url}/kontakt`,
    },
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${site.url}${c.path}`,
    })),
  };
}

export const addressLine = fullAddress;
