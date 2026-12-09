import type { ReactElement } from "react";
import type { Currency, Customer } from "../../model/types";
import type { LayoutVariant } from "../../model/previewOptions";
import type { SheetPalette } from "./styles/previewStyles";

interface PreviewCustomerInfoProps {
  customer: Readonly<Customer>;
  currency: Currency;
  variant: LayoutVariant;
  palette: SheetPalette;
  invoiceNumberDisplay: string;
  issueDateDisplay: string;
}

export default function PreviewCustomerInfo({
  customer,
  currency,
  variant,
  palette,
  invoiceNumberDisplay,
  issueDateDisplay,
}: PreviewCustomerInfoProps): ReactElement {
  if (variant === "compact") {
    return (
      <section
        className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 rounded border px-2.5 py-1.5"
        style={{
          borderColor: palette.border,
          backgroundColor: palette.surfaceTint,
        }}
      >
        <span>
          <span className="font-medium" style={{ color: palette.muted }}>
            Customer:
          </span>{" "}
          {customer.name || "-"}
        </span>
        <span>
          <span className="font-medium" style={{ color: palette.muted }}>
            Phone:
          </span>{" "}
          {customer.phone || "-"}
        </span>
        <span className="min-w-0 flex-1">
          <span className="font-medium" style={{ color: palette.muted }}>
            Address:
          </span>{" "}
          {customer.address || "-"}
        </span>
      </section>
    );
  }

  if (variant === "modern") {
    return (
      <section className="mt-6 grid grid-cols-2 gap-4">
        <div
          className="rounded-lg p-3.5"
          style={{ backgroundColor: palette.surfaceTint }}
        >
          <div
            className="mb-1 text-[11px] font-bold uppercase tracking-wider"
            style={{ color: palette.accentText }}
          >
            Billed To
          </div>
          <div className="font-semibold">{customer.name || "-"}</div>
          <div className="text-xs" style={{ color: palette.muted }}>
            {customer.phone}
          </div>
          <div className="mt-0.5 text-xs" style={{ color: palette.muted }}>
            {customer.address}
          </div>
        </div>

        <div
          className="rounded-lg p-3.5"
          style={{ backgroundColor: palette.surfaceTint }}
        >
          <div
            className="mb-1 text-[11px] font-bold uppercase tracking-wider"
            style={{ color: palette.accentText }}
          >
            Invoice Details
          </div>
          <div className="flex justify-between text-xs">
            <span style={{ color: palette.muted }}>Invoice Number</span>
            <span className="font-semibold">{invoiceNumberDisplay}</span>
          </div>
          <div className="mt-1 flex justify-between text-xs">
            <span style={{ color: palette.muted }}>Issue Date</span>
            <span className="font-semibold">{issueDateDisplay}</span>
          </div>
          <div className="mt-1 flex justify-between text-xs">
            <span style={{ color: palette.muted }}>Currency</span>
            <span className="font-semibold">{currency}</span>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mt-5 flex items-start justify-between gap-6">
      <div className="space-y-0.5">
        <div
          className="mb-1 text-xs font-semibold uppercase tracking-wider"
          style={{ color: palette.accentText }}
        >
          Bill To
        </div>
        <p>
          <span className="font-medium">Customer Name:</span> {customer.name}
        </p>
        <p>
          <span className="font-medium">Phone:</span> {customer.phone}
        </p>
        <p>
          <span className="font-medium">Address:</span> {customer.address}
        </p>
      </div>

      <div className="shrink-0 space-y-0.5 text-right">
        <p>
          <span className="font-medium">Invoice Number:</span>{" "}
          {invoiceNumberDisplay}
        </p>
        <p>
          <span className="font-medium">Date:</span> {issueDateDisplay}
        </p>
      </div>
    </section>
  );
}
