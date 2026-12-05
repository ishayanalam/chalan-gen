import type { ReactElement } from "react";
import type { Customer, Invoice, Organization } from "../../model/types";
import { Field } from "./Field";
import { TextInput } from "./TextInput";
import { NumberInput } from "./NumberInput";
import { Section } from "./Section";
import { calculateTotals } from "../../model/calc";
import { formatSignedTaka, formatTaka } from "../../helpers/format";
import { inputClass } from "../ui/inputClass";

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

interface InvoiceEditorProps {
  invoice: Invoice;
  onChange: (next: Invoice) => void;
}

export function InvoiceEditor({
  invoice,
  onChange,
}: InvoiceEditorProps): ReactElement {
  const totals = calculateTotals(invoice);

  // Partial<Customer> means "any few fields of Customer"
  function updateCustomer(changes: Partial<Customer>): void {
    onChange({ ...invoice, customer: { ...invoice.customer, ...changes } });
  }

  function updateOrganization(changes: Partial<Organization>): void {
    onChange({
      ...invoice,
      organization: { ...invoice.organization, ...changes },
    });
  }

  return (
    <div className="space-y-3">
      <Section title="Organization" collapsible>
        <div className="space-y-2">
          <Field label="Name">
            <TextInput
              className="w-full"
              value={invoice.organization.name}
              onChange={(name) => updateOrganization({ name })}
            />
          </Field>
          <Field label="Address and details">
            <textarea
              className={`${inputClass} w-full resize-none`}
              rows={2}
              value={invoice.organization.details}
              onChange={(e) => updateOrganization({ details: e.target.value })}
            />
          </Field>
        </div>
      </Section>

      <Section title="Invoice and customer">
        <div className="grid grid-cols-2 gap-2">
          <Field label="Invoice number">
            <TextInput
              className="w-full"
              value={invoice.invoiceNumber ?? ""}
              onChange={(invoiceNumber) =>
                onChange({ ...invoice, invoiceNumber })
              }
            />
          </Field>
          <Field label="Date">
            <input
              className={`${inputClass} w-full`}
              type="date"
              value={invoice.issueDate}
              onChange={(e) =>
                onChange({ ...invoice, issueDate: e.target.value })
              }
            />
          </Field>
          <Field label="Customer name">
            <TextInput
              className="w-full"
              value={invoice.customer.name}
              onChange={(name) => updateCustomer({ name })}
            />
          </Field>
          <Field label="Phone">
            <TextInput
              className="w-full"
              value={invoice.customer.phone}
              onChange={(phone) => updateCustomer({ phone })}
            />
          </Field>
          <Field label="Address" className="col-span-2">
            <TextInput
              className="w-full"
              value={invoice.customer.address}
              onChange={(address) => updateCustomer({ address })}
            />
          </Field>
        </div>
      </Section>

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
