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
    <div className="grid min-h-screen grid-cols-2 gap-6 bg-gray-100 p-6">
      <div className="space-y-6 print:hidden">
        <InvoiceEditor
          invoice={invoice}
          onChange={(next) =>
            dispatch({ type: "REPLACE_INVOICE", invoice: next })
          }
          dispatch={dispatch}
        />
        {/* <ItemsEditor items={invoice.items} dispatch={dispatch} /> */}
      </div>
      <InvoicePreview invoice={invoice} />
    </div>
  );
}

export default App;
