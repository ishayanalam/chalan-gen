import { Section } from "./Section";
import { Field } from "./Field";
import { TextInput } from "./TextInput";
import { inputClass } from "../ui/inputClass";

import type { Invoice, Customer } from "../../model/types";
import type { ReactElement } from "react";

interface CustomerDetailsProps {
  invoice: Invoice;
  onChange: (next: Invoice) => void;
}

export default function CustomerDetails({
  invoice,
  onChange,
}: CustomerDetailsProps): ReactElement {
  function updateCustomer(changes: Partial<Customer>): void {
    onChange({ ...invoice, customer: { ...invoice.customer, ...changes } });
  }
  return (
    <>
      <Section title="Invoice and Customer">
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
    </>
  );
}
