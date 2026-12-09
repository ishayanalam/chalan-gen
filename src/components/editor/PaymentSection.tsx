import type { ReactElement } from "react";
import { formatSignedTaka, formatTaka } from "../../helpers/format";
import { calculateTotals } from "../../model/calc";
import type { Invoice } from "../../model/types";
import { NumberInput } from "./NumberInput";

interface PaymentSectionProps {
  invoice: Invoice;
  onChange: (next: Invoice) => void;
}

export default function PaymentSection({
  invoice,
  onChange,
}: PaymentSectionProps): ReactElement {
  const totals = calculateTotals(invoice);
  const isOverpaid = totals.overpaid > 0;
  const hasDue = totals.due > 0;

  return (
    <section
      aria-label="Totals and payment"
      className="rounded-field border border-line bg-surface p-2.5 shadow-xs sm:p-3"
    >
      <div className="grid grid-cols-3 gap-2 border-b border-line pb-2">
        <div>
          <div className="text-label font-medium text-muted">Subtotal</div>
          <div className="text-xs font-semibold tabular-nums text-ink sm:text-sm">
            {formatTaka(totals.subtotal)}
          </div>
        </div>

        <div>
          <div className="text-label font-medium text-muted">Rounding</div>
          <div className="text-xs font-semibold tabular-nums text-ink sm:text-sm">
            {formatSignedTaka(totals.roundingAdjustment)}
          </div>
        </div>

        <div className="text-right">
          <div className="text-label font-medium text-muted">Total</div>
          <div className="text-xs font-bold tabular-nums text-ink sm:text-sm">
            {formatTaka(totals.amountToPay)}
          </div>
        </div>
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <label className="flex items-center gap-2">
          <span className="text-xs font-medium text-muted">Paid</span>
          <NumberInput
            className="w-24 sm:w-28"
            placeholder="0.00"
            ariaLabel="Amount paid"
            value={invoice.amountPaid}
            onChange={(amountPaid) => onChange({ ...invoice, amountPaid })}
          />
        </label>

        <div
          className={`flex items-baseline gap-2 rounded-field px-2.5 py-1 ${
            isOverpaid || !hasDue
              ? "bg-success/10 text-success"
              : "bg-danger/10 text-danger"
          }`}
        >
          <span className="text-xs font-medium">
            {isOverpaid ? "Overpaid" : "Due"}
          </span>
          <span className="text-sm font-bold tabular-nums">
            {isOverpaid
              ? formatSignedTaka(totals.overpaid)
              : formatTaka(totals.due)}
          </span>
        </div>
      </div>
    </section>
  );
}
