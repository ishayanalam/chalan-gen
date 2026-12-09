import { useEffect, useState, type ReactElement } from "react";
import type { Invoice } from "../../model/types";
import { calculateTotals } from "../../model/calc";
import { formatDate } from "../../helpers/format";
import {
  DEFAULT_PREVIEW_OPTIONS,
  getBackgroundStyle,
  resolveTheme,
  type InvoicePreviewOptions,
} from "../../model/previewOptions";
import { loadPreviewOptions, savePreviewOptions } from "../../helpers/storage";
import PreviewOptionsBar from "./styles/PreviewOptionsBar";
import PreviewHeader from "./PreviewHeader";
import PreviewCustomerInfo from "./PreviewCustomerInfo";
import PreviewItemsTable from "./PreviewItemsTable";
import PreviewTotals from "./PreviewTotals";
import { getSheetPalette, getShopNameClass } from "./styles/previewStyles";

interface InvoicePreviewProps {
  invoice: Readonly<Invoice>;
}

export default function InvoicePreview({
  invoice,
}: InvoicePreviewProps): ReactElement {
  const [options, setOptions] = useState<InvoicePreviewOptions>(
    loadPreviewOptions,
  );

  useEffect(() => {
    savePreviewOptions(options);
  }, [options]);

  const totals = calculateTotals(invoice);
  const variant = options.layout.variant;
  const theme = resolveTheme(options.theme);
  const palette = getSheetPalette(theme, options.background.color);
  const shopNameClass = getShopNameClass(variant, options.layout.shopNameSize);
  const bgStyle = getBackgroundStyle(options.background);

  const sheetPaddingClass =
    variant === "compact"
      ? "p-5 text-xs"
      : variant === "modern"
        ? "p-9 text-sm"
        : "p-8 text-sm";

  const invoiceNumberDisplay = invoice.invoiceNumber || "-";
  const issueDateDisplay = formatDate(invoice.issueDate);

  return (
    <div>
      <PreviewOptionsBar
        options={options}
        onChange={setOptions}
        onReset={() => setOptions(DEFAULT_PREVIEW_OPTIONS)}
      />

      <div
        className={`invoice-sheet mx-auto min-h-[297mm] w-full max-w-[210mm] overflow-hidden shadow print:shadow-none ${
          variant === "modern" ? "" : sheetPaddingClass
        }`}
        style={{
          ...bgStyle,
          color: palette.ink,
          fontFamily: theme.fontFamily,
        }}
      >
        {variant === "modern" && (
          <div
            className="h-2.5 w-full"
            style={{ backgroundColor: theme.accent }}
          />
        )}

        <div className={variant === "modern" ? sheetPaddingClass : ""}>
          <PreviewHeader
            organization={invoice.organization}
            variant={variant}
            shopNameClass={shopNameClass}
            theme={theme}
            palette={palette}
            invoiceNumberDisplay={invoiceNumberDisplay}
            issueDateDisplay={issueDateDisplay}
          />

          <PreviewCustomerInfo
            customer={invoice.customer}
            currency={invoice.currency}
            variant={variant}
            palette={palette}
            invoiceNumberDisplay={invoiceNumberDisplay}
            issueDateDisplay={issueDateDisplay}
          />

          <PreviewItemsTable
            items={invoice.items}
            variant={variant}
            theme={theme}
            palette={palette}
          />

          <PreviewTotals
            totals={totals}
            amountPaid={invoice.amountPaid}
            variant={variant}
            theme={theme}
            palette={palette}
          />
        </div>
      </div>
    </div>
  );
}
