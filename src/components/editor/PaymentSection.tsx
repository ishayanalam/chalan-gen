import { type ReactElement } from "react";
import { formatSignedTaka, formatTaka } from "../../helpers/format";

import { NumberInput } from "./NumberInput";
import { Section } from "./Section";
import { calculateTotals } from "../../model/calc";
import type { Invoice } from "../../model/types";

type Tone = "default" | "danger" | "success";

const toneClass: Record<Tone, string> = {
  default: "text-ink",
  danger: "text-danger",
  success: "text-success",
};

interface SummaryRowProps {
  label: string;
  value: string;
  tone?: Tone;
  bold?: boolean;
}

function SummaryRow({
  label,
  value,
  tone = "default",
  bold = false,
}: SummaryRowProps): ReactElement {
  return (
    <div
      className={`flex justify-between text-sm ${toneClass[tone]} ${bold ? "font-semibold" : ""}`}
    >
      <span>{label}</span>
      <span className="tabular-nums">{value}</span>
    </div>
  );
}
interface PaymentSectionProps {
  invoice: Invoice;
  onChange: (next: Invoice) => void;
}

function PaymentSection({
  invoice,
  onChange,
}: PaymentSectionProps): ReactElement {
  const totals = calculateTotals(invoice);
  return (
    <div>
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
    </div>
  );
}

export default PaymentSection;
