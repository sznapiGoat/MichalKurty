import { cn } from "@/lib/utils";

export type PriceRow = {
  item: string;
  unit: string;
  /** Undefined renders the placeholder marker instead of a made-up number. */
  price?: string;
  note?: string;
};

export type PriceGroup = {
  title: string;
  rows: PriceRow[];
};

export function PricingTable({ groups }: { groups: PriceGroup[] }) {
  return (
    <div className="space-y-12">
      {groups.map((group) => (
        <div key={group.title}>
          <h3 className="font-display text-xl font-bold tracking-tight">
            {group.title}
          </h3>
          <table className="mt-5 w-full border-collapse text-left">
            <caption className="sr-only">
              Orientační ceník: {group.title}
            </caption>
            <thead>
              <tr className="border-y border-ink/15">
                <th scope="col" className="spec-label py-3 font-normal text-ink/40">
                  Úkon
                </th>
                <th
                  scope="col"
                  className="spec-label hidden py-3 font-normal text-ink/40 sm:table-cell"
                >
                  Jednotka
                </th>
                <th
                  scope="col"
                  className="spec-label py-3 text-right font-normal text-ink/40"
                >
                  Cena
                </th>
              </tr>
            </thead>
            <tbody>
              {group.rows.map((row) => (
                <tr key={row.item} className="border-b border-ink/10 align-top">
                  <th scope="row" className="py-4 pr-4 font-normal">
                    <span className="block text-[15px] font-medium text-ink">
                      {row.item}
                    </span>
                    {row.note && (
                      <span className="mt-1 block text-[13px] text-ink/55">
                        {row.note}
                      </span>
                    )}
                    <span className="mt-1 block font-mono text-[11px] uppercase tracking-[0.14em] text-ink/40 sm:hidden">
                      {row.unit}
                    </span>
                  </th>
                  <td className="hidden py-4 font-mono text-[12px] uppercase tracking-[0.12em] text-ink/50 sm:table-cell">
                    {row.unit}
                  </td>
                  <td
                    className={cn(
                      "py-4 text-right font-mono text-[13px]",
                      row.price ? "text-ink" : "text-copper-deep"
                    )}
                  >
                    {row.price ?? "[PLACEHOLDER]"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}
