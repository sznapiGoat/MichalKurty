import type { ReferenceItem } from "@/components/site/reference-gallery";

/**
 * Alt texts describe what is actually visible in each frame, checked against
 * the image itself, not against the file name.
 * Photos are illustrative stock (Pexels licence) and are meant to be swapped
 * for the client's own job photos. See PODKLADY-OD-KLIENTA.md.
 */
export const references: ReferenceItem[] = [
  {
    src: "/fotky/vymena-starych-rozvodu.jpg",
    alt: "Zkorodované pozinkované potrubí a dva rohové ventily na porušené omítce, připravené k výměně",
    title: "Výměna starých ocelových rozvodů",
    place: "Znojmo",
    scope:
      "Původní pozinkované stoupačky nahrazené novým rozvodem studené a teplé vody, zakončeno tlakovou zkouškou.",
  },
  {
    src: "/fotky/servis-plynoveho-kotle.jpg",
    alt: "Ruka v rukavici nastavuje oběhové čerpadlo v otevřeném plynovém kotli, displej ukazuje 42",
    title: "Servis plynového kotle",
    place: "Znojmo",
    scope:
      "Prohlídka před sezonou, kontrola oběhového čerpadla a tlaku v soustavě, doladění regulace.",
  },
  {
    src: "/fotky/rozdelovac-topeni.jpg",
    alt: "Rozdělovač topení s manometrem, červeným kulovým kohoutem a spoji z měděného potrubí",
    title: "Rozdělovač a rozvody topení",
    place: "Znojmo",
    scope:
      "Nový rozdělovač s uzávěry na jednotlivé větve, aby šlo topení regulovat po místnostech.",
  },
  {
    src: "/fotky/tepelne-cerpadlo-zahrada.jpg",
    alt: "Venkovní jednotka tepelného čerpadla na soklu u zdi cihlového domu, kolem zeleň zahrady",
    title: "Údržba tepelného čerpadla",
    place: "Okolí Znojma",
    scope:
      "Roční údržba venkovní jednotky, čištění výparníku a kontrola průtoku v otopné soustavě.",
  },
  {
    src: "/fotky/priprava-rozvodu-koupelna.jpg",
    alt: "Zaslepené vývody vody a ventil s červenou rukojetí na bílé stěně před osazením koupelny",
    title: "Příprava rozvodů pro koupelnu",
    place: "Znojmo",
    scope:
      "Přesun rozvodů podle nového rozmístění, vývody připravené pro zařizovací předměty a baterie.",
  },
  {
    src: "/fotky/svarovani-potrubi.jpg",
    alt: "Svařování ocelové trubky, od hořáku odletují jiskry, ruce ve svářečských rukavicích",
    title: "Svařování ocelového potrubí",
    place: "Znojmo",
    scope:
      "Spoj, který nešlo udělat lisováním, svařený na místě bez demontáže zbytku rozvodu.",
  },
];
