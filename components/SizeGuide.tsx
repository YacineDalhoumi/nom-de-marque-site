import type { Product } from "@/data/products";

/** Guides des tailles : modifiez les mesures ici (en cm). */
const guides = {
  hauts: {
    head: ["Taille", "XS", "S", "M", "L", "XL", "XXL"],
    rows: [
      ["Tour de poitrine", "86–90", "90–94", "94–98", "98–104", "104–110", "110–116"],
      ["Tour de taille", "74–78", "78–82", "82–86", "86–92", "92–98", "98–104"],
      ["Équivalence", "44", "46", "48", "50", "52", "54"],
    ],
  },
  bas: {
    head: ["Taille", "38", "40", "42", "44", "46", "48"],
    rows: [
      ["Tour de taille", "72–75", "76–79", "80–83", "84–87", "88–91", "92–95"],
      ["Tour de hanches", "90–93", "94–97", "98–101", "102–105", "106–109", "110–113"],
      ["Équivalence US", "W28", "W30", "W32", "W34", "W36", "W38"],
    ],
  },
};

export function SizeGuide({ type }: { type: Product["sizeGuide"] }) {
  if (type === "unique") return <p>Cette pièce existe en taille unique.</p>;
  const g = guides[type];
  return (
    <div>
      <div className="-mx-1 overflow-x-auto">
        <table className="w-full min-w-[420px] text-left text-[0.8rem] tabular-nums">
          <caption className="sr-only">Guide des tailles, mesures en centimètres</caption>
          <thead>
            <tr className="border-b border-stone/60">
              {g.head.map((h, i) => (
                <th key={h} scope="col" className={`px-1 py-2 font-medium ${i === 0 ? "" : "text-center"}`}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {g.rows.map(([label, ...cells]) => (
              <tr key={label} className="border-b border-stone/30">
                <th scope="row" className="px-1 py-2 font-normal text-muted">
                  {label}
                </th>
                {cells.map((c, i) => (
                  <td key={i} className="px-1 py-2 text-center">
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-muted">
        Mesures du corps, en centimètres. Entre deux tailles ? Écrivez-nous, nous vous conseillerons.
      </p>
    </div>
  );
}
