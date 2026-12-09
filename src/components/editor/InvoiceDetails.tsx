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
    <Section title="Invoice Details">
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
      </div>
    </Section>
  );
}
