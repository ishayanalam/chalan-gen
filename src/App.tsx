import { useReducer } from "react";
import InvoicePreview from "./components/preview/InvoicePreview";
import { sampleInvoice } from "./model/sample";
import { InvoiceEditor } from "./components/editor/InvoiceEditor";
import { invoiceReducer } from "./model/reducer";
import ItemsEditor from "./components/editor/ItemsEditor";

function App() {
  const [invoice, dispatch] = useReducer(invoiceReducer, sampleInvoice);

  return (
    <div className="grid min-h-screen grid-cols-2 gap-6 bg-gray-100 p-6">
      <div className="space-y-6 print:hidden">
        <InvoiceEditor
          invoice={invoice}
          onChange={(next) =>
            dispatch({ type: "REPLACE_INVOICE", invoice: next })
          }
        />
        {/* <ItemsEditor items={invoice.items} dispatch={dispatch} /> */}
      </div>
      <InvoicePreview invoice={invoice} />
    </div>
  );
}

export default App;
