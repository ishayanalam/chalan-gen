import type { ReactElement } from "react";
import type { Invoice } from "../../model/types";
import { calculateLineTotal, calculateTotals } from "../../model/calc";
import { formatDate, formatSignedTaka, formatTaka } from "../../helpers/format";

interface InvoicePreviewProps {
  invoice: Readonly<Invoice>;
}

interface TotalRowProps {
  label: string;
  value: string;
  bold?: boolean;
}

function TotalRow({ label, value, bold = false }: TotalRowProps): ReactElement {
  return (
    <div
      className={`flex justify-between gap-8 px-3 py-1.5 ${bold ? "font-semibold" : ""}`}
    >
      <span>{label}</span>
      <span className="tabular-nums">{value}</span>
    </div>
  );
}

export default function InvoicePreview({
  invoice,
}: InvoicePreviewProps): ReactElement {
  const { organization, customer, items, amountPaid } = invoice;
  const totals = calculateTotals(invoice);

  return (
    <div className="mx-auto min-h-[297mm] w-full max-w-[210mm] bg-white p-8 text-sm text-gray-900 shadow print:shadow-none">
      {/* Header */}
      <header className="flex items-start gap-6">
        <div className="flex h-20 w-28 items-center">
          {organization.logo ? (
            <img
              src={organization.logo}
              alt={`${organization.name} logo`}
              className="max-h-full max-w-full object-contain"
            />
          ) : (
            <div className="flex h-20 w-20 items-center justify-center border text-xs">
              {organization.name}
            </div>
          )}
        </div>

        <div className="flex-1 text-center">
          <h1 className="text-xl font-bold">{organization.name}</h1>
          <p className="whitespace-pre-line text-xs">{organization.details}</p>
        </div>

        {/* Same width as the logo box, so the name stays centered */}
        <div className="h-20 w-28" />
      </header>
      {/* Customer and invoice info */}
      <section className="mt-6 space-y-0.5">
        <p>
          <span className="font-medium">Customer Name:</span> {customer.name}
        </p>
        <p>
          <span className="font-medium">Phone:</span> {customer.phone}
        </p>
        <p>
          <span className="font-medium">Address:</span> {customer.address}
        </p>
        <p>
          <span className="font-medium">Invoice Number:</span>{" "}
          {invoice.invoiceNumber ?? "-"}
        </p>
        <p>
          <span className="font-medium">Date:</span>{" "}
          {formatDate(invoice.issueDate)}
        </p>
      </section>

      {/* Items table */}
      <section className="mt-6 overflow-hidden rounded-lg border">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b bg-gray-50 text-left">
              <th className="w-10 px-3 py-2">#</th>
              <th className="px-3 py-2">Product</th>
              <th className="px-3 py-2 text-right">Price</th>
              <th className="px-3 py-2 text-right">Qty</th>
              <th className="px-3 py-2 text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => (
              <tr key={item.id} className="border-b last:border-b-0">
                <td className="px-3 py-2">{index + 1}</td>
                <td className="px-3 py-2">{item.productName}</td>
                <td className="px-3 py-2 text-right tabular-nums">
                  {formatTaka(item.unitPrice)}
                </td>
                <td className="px-3 py-2 text-right tabular-nums">
                  {item.quantity}
                </td>
                <td className="px-3 py-2 text-right tabular-nums">
                  {formatTaka(calculateLineTotal(item))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Totals */}
      <section className="mt-4 flex justify-end">
        <div className="min-w-64 divide-y rounded-lg border">
          <TotalRow label="Subtotal" value={formatTaka(totals.subtotal)} />
          <TotalRow
            label="Rounding"
            value={formatSignedTaka(totals.roundingAdjustment)}
          />
          <TotalRow
            label="Amount to pay"
            value={formatTaka(totals.amountToPay)}
            bold
          />
          <TotalRow label="Paid" value={formatTaka(amountPaid)} />
          {totals.overpaid > 0 ? (
            <TotalRow
              label="Overpaid"
              value={formatSignedTaka(totals.overpaid)}
              bold
            />
          ) : (
            <TotalRow label="Due" value={formatTaka(totals.due)} bold />
          )}
        </div>
      </section>
    </div>
  );
}
