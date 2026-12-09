import type { CSSProperties, ReactElement } from "react";
import type { InvoiceTotals, Taka } from "../../model/types";
import type { LayoutVariant, ResolvedTheme } from "../../model/previewOptions";
import { formatSignedTaka, formatTaka } from "../../helpers/format";
import type { SheetPalette } from "./styles/previewStyles";

interface TotalRowProps {
  label: string;
  value: string;
  bold?: boolean;
  compact?: boolean;
  style?: CSSProperties;
}

function TotalRow({
  label,
  value,
  bold = false,
  compact = false,
  style,
}: TotalRowProps): ReactElement {
  return (
    <div
      className={`flex justify-between gap-6 ${compact ? "px-2.5 py-1" : "px-3 py-1.5"} ${bold ? "font-semibold" : ""}`}
      style={style}
    >
      <span>{label}</span>
      <span className="tabular-nums">{value}</span>
    </div>
  );
}

interface PreviewTotalsProps {
  totals: Readonly<InvoiceTotals>;
  amountPaid: Taka;
  variant: LayoutVariant;
  theme: ResolvedTheme;
  palette: SheetPalette;
}

export default function PreviewTotals({
  totals,
  amountPaid,
  variant,
  theme,
  palette,
}: PreviewTotalsProps): ReactElement {
  const isCompact = variant === "compact";
  const isModern = variant === "modern";
  const rowBorder = { borderBottom: `1px solid ${palette.border}` };
  const finalHighlight = isModern
    ? {
        backgroundColor: theme.accent,
        color: theme.accentContrast,
      }
    : undefined;

  const boxClass = isCompact
    ? "min-w-56 rounded border"
    : isModern
      ? "min-w-72 rounded-lg border"
      : "min-w-64 rounded-lg border";

  return (
    <section className={`flex justify-end ${isCompact ? "mt-3" : "mt-5"}`}>
      <div
        className={`overflow-hidden ${boxClass}`}
        style={{ borderColor: palette.border }}
      >
        <TotalRow
          label="Subtotal"
          value={formatTaka(totals.subtotal)}
          compact={isCompact}
          style={rowBorder}
        />
        <TotalRow
          label="Rounding"
          value={formatSignedTaka(totals.roundingAdjustment)}
          compact={isCompact}
          style={rowBorder}
        />
        <TotalRow
          label="Amount to pay"
          value={formatTaka(totals.amountToPay)}
          bold
          compact={isCompact}
          style={{
            ...rowBorder,
            backgroundColor: isModern ? palette.surfaceTint : undefined,
          }}
        />
        <TotalRow
          label="Paid"
          value={formatTaka(amountPaid)}
          compact={isCompact}
          style={rowBorder}
        />
        {totals.overpaid > 0 ? (
          <TotalRow
            label="Overpaid"
            value={formatSignedTaka(totals.overpaid)}
            bold
            compact={isCompact}
            style={finalHighlight}
          />
        ) : (
          <TotalRow
            label="Due"
            value={formatTaka(totals.due)}
            bold
            compact={isCompact}
            style={finalHighlight}
          />
        )}
      </div>
    </section>
  );
}
