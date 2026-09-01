import type { PriceGroup } from "@/components/site/pricing-table";

/**
 * The current site publishes no prices. Rows describe real, chargeable work;
 * every amount stays a marked placeholder until the client confirms sazby.
 * [PLACEHOLDER PRICING]
 */
export const pricing: PriceGroup[] = [
  {
    title: "Výjezd a práce",
    rows: [
      { item: "Výjezd ve Znojmě", unit: "za výjezd", note: "Účtuje se jednou za návštěvu." },
      { item: "Výjezd mimo Znojmo", unit: "Kč / km", note: "Podle potvrzeného dojezdu." },
      { item: "Hodinová sazba", unit: "Kč / hod" },
      { item: "Práce mimo pracovní dobu", unit: "příplatek", note: "Večery, víkendy a svátky." },
    ],
  },
  {
    title: "Vodoinstalace",
    rows: [
      { item: "Výměna baterie", unit: "za kus" },
      { item: "Nový rozvod vody", unit: "Kč / bm", note: "Cena podle materiálu a vedení." },
      { item: "Oprava netěsnosti", unit: "za úkon" },
      { item: "Připojení spotřebiče", unit: "za kus", note: "Pračka, myčka, boiler." },
    ],
  },
  {
    title: "Topení a kotle",
    rows: [
      { item: "Prohlídka kotle před sezonou", unit: "za úkon" },
      { item: "Oprava kotle", unit: "Kč / hod", note: "Bez ceny náhradních dílů." },
      { item: "Výměna kotle", unit: "podle rozsahu" },
      { item: "Montáž radiátoru", unit: "za kus" },
      { item: "Odvzdušnění a dopuštění soustavy", unit: "za úkon" },
    ],
  },
  {
    title: "Tepelná čerpadla",
    rows: [
      { item: "Roční údržba", unit: "za úkon" },
      { item: "Kontrola nastavení a regulace", unit: "za úkon" },
      { item: "Napojení na otopnou soustavu", unit: "podle rozsahu" },
    ],
  },
];
