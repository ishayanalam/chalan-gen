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
    <div className="flex h-full min-h-0 flex-col">
      <div className="min-h-0 flex-1 space-y-2.5 overflow-y-auto pb-2 lg:pr-1">
        <OrganizationSection invoice={invoice} onChange={onChange} />
        <CustomerDetails invoice={invoice} onChange={onChange} />
        <InvoiceDetails invoice={invoice} onChange={onChange} />
        <ItemsEditor items={invoice.items} dispatch={dispatch} />
      </div>

      <div className="shrink-0 bg-page pt-2">
        <PaymentSection invoice={invoice} onChange={onChange} />
      </div>
    </div>
  );
}
