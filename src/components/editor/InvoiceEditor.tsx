import type { ReactElement } from "react";
import type { Customer, Invoice, Organization } from "../../model/types";
import { Field } from "./Field";
import { TextInput } from "./TextInput";
import { calculateTotals } from "../../model/calc";
import { formatSignedTaka, formatTaka } from "../../helpers/format";
import { NumberInput } from "./NumberInput";

interface InvoiceEditorProps {
  invoice: Invoice;
  onChange: (next: Invoice) => void;
}

export function InvoiceEditor({
  invoice,
  onChange,
}: InvoiceEditorProps): ReactElement {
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
  const totals = calculateTotals(invoice);

  return (
    <div className="space-y-6">
      <section className="space-y-3">
        <h2 className="font-semibold">Organization</h2>
        <Field label="Name">
          <TextInput
            className="w-full"
            value={invoice.organization.name}
            onChange={(name) => updateOrganization({ name })}
          />
        </Field>
        <Field label="Address and details">
          <textarea
            className="w-full rounded border px-2 py-1"
            rows={3}
            value={invoice.organization.details}
            onChange={(e) => updateOrganization({ details: e.target.value })}
          />
        </Field>
      </section>

      <section className="space-y-3">
        <h2 className="font-semibold">Invoice</h2>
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
            className="w-full rounded border px-2 py-1"
            type="date"
            value={invoice.issueDate}
            onChange={(e) =>
              onChange({ ...invoice, issueDate: e.target.value })
            }
          />
        </Field>
      </section>

      <section className="space-y-3">
        <h2 className="font-semibold">Customer</h2>
        <Field label="Name">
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
        <Field label="Address">
          <TextInput
            className="w-full"
            value={invoice.customer.address}
            onChange={(address) => updateCustomer({ address })}
          />
        </Field>
      </section>

      <section className="space-y-2">
        <h2 className="font-semibold">Payment</h2>

        <div className="flex justify-between">
          <span>Subtotal</span>
          <span className="tabular-nums">{formatTaka(totals.subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span>Rounding</span>
          <span className="tabular-nums">
            {formatSignedTaka(totals.roundingAdjustment)}
          </span>
        </div>
        <div className="flex justify-between font-medium">
          <span>Amount to pay</span>
          <span className="tabular-nums">{formatTaka(totals.amountToPay)}</span>
        </div>

        <Field label="Amount paid by customer">
          <NumberInput
            className="w-full"
            value={invoice.amountPaid}
            onChange={(amountPaid) => onChange({ ...invoice, amountPaid })}
          />
        </Field>

        {totals.overpaid > 0 ? (
          <div className="flex justify-between font-semibold text-green-700">
            <span>Overpaid (return to customer)</span>
            <span className="tabular-nums">
              {formatSignedTaka(totals.overpaid)}
            </span>
          </div>
        ) : (
          <div className="flex justify-between font-semibold text-red-700">
            <span>Due</span>
            <span className="tabular-nums">{formatTaka(totals.due)}</span>
          </div>
        )}
      </section>
    </div>
  );
}
