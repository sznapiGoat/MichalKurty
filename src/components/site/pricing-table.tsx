export type PriceRow = {
  item: string;
  /** How the work is charged, e.g. "za výjezd", "za běžný metr". */
  unit: string;
  /** Fill in once the client confirms rates. Empty means no price column. */
  price?: string;
  note?: string;
};

export type PriceGroup = {
  title: string;
  rows: PriceRow[];
};

export function PricingTable({ groups }: { groups: PriceGroup[] }) {
  // The column only appears once there is at least one real number to show.
  const hasPrices = groups.some((g) => g.rows.some((r) => r.price));

  return (
    <div className="space-y-12">
      {groups.map((group) => (
        <div key={group.title}>
          <h2 className="font-display text-xl font-bold tracking-tight">
            {group.title}
          </h2>
          <table className="mt-5 w-full border-collapse text-left">
            <caption className="sr-only">
              Přehled účtovaných prací: {group.title}
            </caption>
            <thead>
              <tr className="border-y border-ink/15">
                <th scope="col" className="spec-label py-3 font-normal text-ink/65">
                  Úkon
                </th>
                <th
                  scope="col"
                  className="spec-label py-3 text-right font-normal text-ink/65"
                >
                  Jak se účtuje
                </th>
                {hasPrices && (
                  <th
                    scope="col"
                    className="spec-label py-3 pl-6 text-right font-normal text-ink/65"
                  >
                    Cena
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {group.rows.map((row) => (
                <tr key={row.item} className="border-b border-ink/10 align-top">
                  <th scope="row" className="py-4 pr-6 font-normal">
                    <span className="block text-[15px] font-medium text-ink">
                      {row.item}
                    </span>
                    {row.note && (
                      <span className="mt-1 block text-[13px] text-ink/70">
                        {row.note}
                      </span>
                    )}
                  </th>
                  <td className="py-4 text-right font-mono text-[12px] uppercase tracking-[0.12em] text-ink/65">
                    {row.unit}
                  </td>
                  {hasPrices && (
                    <td className="py-4 pl-6 text-right font-mono text-[13px] text-ink">
                      {row.price ?? "dle domluvy"}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}
