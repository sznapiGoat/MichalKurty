/**
 * Single source of truth for NAP data and navigation.
 * Everything here maps 1:1 to fields that would later move into Sanity.
 */

export const site = {
  name: "Michal Kurty",
  legalName: "Michal Kurty",
  role: "Vodoinstalatér, topenář, servis kotlů",
  url: "https://michal-kurty.vercel.app",
  street: "Aninská 8",
  city: "Znojmo",
  postalCode: "671 81",
  country: "CZ",
  ico: "22540482",
  phone: "+420 608 671 306",
  phoneHref: "tel:+420608671306",
  whatsapp: "https://wa.me/420608671306",
  email: "kurty.miso1989@gmail.com",
  emailHref: "mailto:kurty.miso1989@gmail.com",
  /**
   * The current Webnode site contradicts itself: one section claims
   * "Znojmo i po celé ČR", another "Znojmo a okolí". The narrower claim is
   * used here because it is the one that cannot overpromise.
   * Still to be confirmed, see PODKLADY-OD-KLIENTA.md.
   */
  serviceArea: "Znojmo a okolí",
  serviceAreaNote: "Vzdálenější zakázky po domluvě.",
} as const;

export const nav = [
  { href: "/vodoinstalace", label: "Vodoinstalace" },
  { href: "/topeni-a-kotle", label: "Topení a kotle" },
  { href: "/tepelna-cerpadla", label: "Tepelná čerpadla" },
  { href: "/reference", label: "Reference" },
  { href: "/cenik", label: "Ceník" },
  { href: "/o-nas", label: "O mně" },
  { href: "/kontakt", label: "Kontakt" },
] as const;

export const fullAddress = `${site.street}, ${site.postalCode} ${site.city}`;
