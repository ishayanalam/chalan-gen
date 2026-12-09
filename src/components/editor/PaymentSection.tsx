import type { ReactElement } from "react";
import { formatSignedTaka, formatTaka } from "../../helpers/format";
import { calculateTotals } from "../../model/calc";
import type { Invoice } from "../../model/types";
import { NumberInput } from "./NumberInput";
import { Section } from "./Section";
import { SummaryRow } from "./SummaryRow";

interface PaymentSectionProps {
  invoice: Invoice;
  onChange: (next: Invoice) => void;
}

export default function PaymentSection({
  invoice,
  onChange,
}: PaymentSectionProps): ReactElement {
  const totals = calculateTotals(invoice);

  return (
    <Section title="Payment">
      <div className="space-y-1">
        <SummaryRow label="Subtotal" value={formatTaka(totals.subtotal)} />
        <SummaryRow
          label="Rounding"
          value={formatSignedTaka(totals.roundingAdjustment)}
        />
        <SummaryRow
          label="Amount to pay"
          value={formatTaka(totals.amountToPay)}
          bold
        />

        <div className="flex items-center justify-between py-1 text-sm">
          <span>Paid</span>
          <NumberInput
            className="w-28"
            value={invoice.amountPaid}
            onChange={(amountPaid) => onChange({ ...invoice, amountPaid })}
          />
        </div>

        {totals.overpaid > 0 ? (
          <SummaryRow
            label="Overpaid (return)"
            value={formatSignedTaka(totals.overpaid)}
            tone="success"
            bold
          />
        ) : (
          <SummaryRow
            label="Due"
            value={formatTaka(totals.due)}
            tone="danger"
            bold
          />
        )}
      </div>
    </Section>
  );
}
