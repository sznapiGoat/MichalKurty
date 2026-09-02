import type { PriceGroup } from "@/components/site/pricing-table";

/**
 * The client publishes no rates, so none are invented here. Rows say what is
 * charged and on what basis; `price` stays empty until real numbers arrive,
 * and the table hides the price column while every row is empty.
 */
export const pricing: PriceGroup[] = [
  {
    title: "Výjezd a práce",
    rows: [
      { item: "Výjezd ve Znojmě", unit: "za výjezd", note: "Účtuje se jednou za návštěvu." },
      { item: "Výjezd mimo Znojmo", unit: "podle vzdálenosti", note: "Cenu řeknu dopředu po telefonu." },
      { item: "Hodinová sazba", unit: "za hodinu práce" },
      { item: "Práce mimo pracovní dobu", unit: "příplatek", note: "Večery, víkendy a svátky." },
    ],
  },
  {
    title: "Vodoinstalace",
    rows: [
      { item: "Výměna baterie", unit: "za kus" },
      { item: "Nový rozvod vody", unit: "za běžný metr", note: "Podle materiálu a vedení trasy." },
      { item: "Oprava netěsnosti", unit: "za úkon" },
      { item: "Připojení spotřebiče", unit: "za kus", note: "Pračka, myčka, boiler." },
    ],
  },
  {
    title: "Topení a kotle",
    rows: [
      { item: "Prohlídka kotle před sezonou", unit: "za úkon" },
      { item: "Oprava kotle", unit: "za hodinu práce", note: "Náhradní díly se účtují zvlášť." },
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
