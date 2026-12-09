import type { Dispatch, ReactElement } from "react";
import type { InvoiceAction } from "../../model/reducer";
import type { Invoice } from "../../model/types";
import CustomerDetails from "./CustomerDetails";
import InvoiceDetails from "./InvoiceDetails";
import ItemsEditor from "./ItemsEditor";
import OrganizationSection from "./OrganizationSection";
import PaymentSection from "./PaymentSection";

interface InvoiceEditorProps {
  invoice: Invoice;
  onChange: (next: Invoice) => void;
  dispatch: Dispatch<InvoiceAction>;
}

export function InvoiceEditor({
  invoice,
  onChange,
  dispatch,
}: InvoiceEditorProps): ReactElement {
  return (
    <div className="space-y-3">
      <OrganizationSection invoice={invoice} onChange={onChange} />
      <InvoiceDetails invoice={invoice} onChange={onChange} />
      <CustomerDetails invoice={invoice} onChange={onChange} />
      <ItemsEditor items={invoice.items} dispatch={dispatch} />
      <PaymentSection invoice={invoice} onChange={onChange} />
    </div>
  );
}
