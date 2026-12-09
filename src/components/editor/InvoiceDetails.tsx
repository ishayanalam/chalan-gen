import type { ReactElement } from "react";
import type { Invoice } from "../../model/types";
import { inputClass } from "../ui/inputClass";
import { Field } from "./Field";
import { Section } from "./Section";
import { TextInput } from "./TextInput";

interface InvoiceDetailsProps {
  invoice: Invoice;
  onChange: (next: Invoice) => void;
}

export default function InvoiceDetails({
  invoice,
  onChange,
}: InvoiceDetailsProps): ReactElement {
  return (
    <Section title="Invoice">
      <div className="grid grid-cols-2 gap-2">
        <Field label="No.">
          <TextInput
            className="w-full"
            placeholder="e.g. INV-001"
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
      </div>
    </Section>
  );
}
