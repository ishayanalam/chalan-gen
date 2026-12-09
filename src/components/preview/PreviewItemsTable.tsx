import type { ReactElement } from "react";
import type { LineItem } from "../../model/types";
import type { LayoutVariant, ResolvedTheme } from "../../model/previewOptions";
import { calculateLineTotal } from "../../model/calc";
import { formatTaka } from "../../helpers/format";
import type { SheetPalette } from "./styles/previewStyles";

interface PreviewItemsTableProps {
  items: readonly LineItem[];
  variant: LayoutVariant;
  theme: ResolvedTheme;
  palette: SheetPalette;
}

export default function PreviewItemsTable({
  items,
  variant,
  theme,
  palette,
}: PreviewItemsTableProps): ReactElement {
  const isCompact = variant === "compact";
  const isModern = variant === "modern";
  const cellPad = isCompact ? "px-2.5 py-1.5" : "px-3 py-2";

  const wrapperClass = isCompact
    ? "mt-3 rounded border"
    : isModern
      ? "mt-6 rounded-lg"
      : "mt-5 rounded-lg border";

  return (
    <section
      className={`overflow-hidden ${wrapperClass}`}
      style={isModern ? undefined : { borderColor: palette.border }}
    >
      <table className="w-full border-collapse">
        <thead>
          <tr
            className="text-left"
            style={
              isModern
                ? {
                    backgroundColor: theme.accent,
                    color: theme.accentContrast,
                  }
                : {
                    backgroundColor: palette.surfaceTint,
                    borderBottom: `1px solid ${palette.border}`,
                  }
            }
          >
            <th className={isCompact ? "w-8 px-2.5 py-1.5" : "w-10 px-3 py-2"}>
              #
            </th>
            <th className={cellPad}>Product</th>
            <th className={`${cellPad} text-right`}>Price</th>
            <th className={`${cellPad} text-right`}>Qty</th>
            <th className={`${cellPad} text-right`}>Total</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => {
            const stripeBg =
              isModern && index % 2 === 1 ? palette.rowStripe : undefined;

            return (
              <tr
                key={item.id}
                className="last:border-b-0"
                style={{
                  borderBottom: `1px solid ${palette.border}`,
                  backgroundColor: stripeBg,
                }}
              >
                <td className={cellPad}>{index + 1}</td>
                <td className={cellPad}>{item.productName}</td>
                <td className={`${cellPad} text-right tabular-nums`}>
                  {formatTaka(item.unitPrice)}
                </td>
                <td className={`${cellPad} text-right tabular-nums`}>
                  {item.quantity}
                </td>
                <td className={`${cellPad} text-right tabular-nums`}>
                  {formatTaka(calculateLineTotal(item))}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}
