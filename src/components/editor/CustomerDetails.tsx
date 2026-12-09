import type { ReactElement } from "react";
import type { Customer, Invoice } from "../../model/types";
import { Field } from "./Field";
import { Section } from "./Section";
import { TextInput } from "./TextInput";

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
    <Section title="Customer">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <Field label="Name">
          <TextInput
            className="w-full"
            placeholder="e.g. Tanvir Ahmed"
            value={invoice.customer.name}
            onChange={(name) => updateCustomer({ name })}
          />
        </Field>
        <Field label="Phone">
          <TextInput
            className="w-full"
            placeholder="017XX-XXXXXX"
            value={invoice.customer.phone}
            onChange={(phone) => updateCustomer({ phone })}
          />
        </Field>
        <Field label="Address" className="sm:col-span-2">
          <TextInput
            className="w-full"
            placeholder="Delivery or billing address"
            value={invoice.customer.address}
            onChange={(address) => updateCustomer({ address })}
          />
        </Field>
      </div>
    </Section>
  );
}
