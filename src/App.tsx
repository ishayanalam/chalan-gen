import { useReducer } from "react";
import InvoicePreview from "./components/preview/InvoicePreview";
import { sampleInvoice } from "./model/sample";

import { invoiceReducer } from "./model/reducer";
import ItemsEditor from "./components/editor/ItemsEditor";

function App() {
  const [invoice, dispatch] = useReducer(invoiceReducer, sampleInvoice);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <InvoicePreview invoice={invoice} />
      <ItemsEditor items={invoice.items} dispatch={dispatch} />
    </div>
  );
}

export default App;
