import { useReducer } from "react";
import InvoicePreview from "./components/preview/InvoicePreview";
import { InvoiceEditor } from "./components/editor/InvoiceEditor";
import { invoiceReducer } from "./model/reducer";
import { createEmptyInvoice } from "./model/emptyInvoice";

function App() {
  const [invoice, dispatch] = useReducer(
    invoiceReducer,
    undefined,
    createEmptyInvoice,
  );

  return (
    <div className="grid h-screen grid-cols-2 grid-rows-1 gap-6 overflow-hidden bg-page p-6 print:block print:h-auto print:overflow-visible print:bg-paper print:p-0">
      <div className="min-h-0 overflow-y-auto pr-2 print:hidden">
        <InvoiceEditor
          invoice={invoice}
          onChange={(next) =>
            dispatch({ type: "REPLACE_INVOICE", invoice: next })
          }
          dispatch={dispatch}
        />
      </div>

      <div className="min-h-0 overflow-y-auto print:overflow-visible">
        <InvoicePreview invoice={invoice} />
      </div>
    </div>
  );
}

export default App;
