import { useEffect, useReducer, useState } from "react";
import { InvoiceEditor } from "./components/editor/InvoiceEditor";
import InvoicePreview from "./components/preview/InvoicePreview";
import { loadOrganization, saveOrganization } from "./helpers/storage";
import { createEmptyInvoice } from "./model/emptyInvoice";
import { invoiceReducer } from "./model/reducer";
import type { Invoice } from "./model/types";

type MobilePane = "editor" | "preview";

function createInitialInvoice(): Invoice {
  const invoice = createEmptyInvoice();
  const savedOrganization = loadOrganization();
  return savedOrganization
    ? { ...invoice, organization: savedOrganization }
    : invoice;
}

function App() {
  const [invoice, dispatch] = useReducer(
    invoiceReducer,
    undefined,
    createInitialInvoice,
  );
  const [mobilePane, setMobilePane] = useState<MobilePane>("editor");

  useEffect(() => {
    saveOrganization(invoice.organization);
  }, [invoice.organization]);

  const tabClass = (active: boolean): string =>
    `flex-1 cursor-pointer rounded-field px-3 py-1.5 text-xs font-semibold transition-colors ${
      active
        ? "bg-brand-600 text-brand-ink shadow-xs"
        : "text-muted hover:text-ink"
    }`;

  return (
    <div className="flex h-[100dvh] flex-col overflow-hidden bg-page p-3 sm:p-4 lg:grid lg:h-screen lg:grid-cols-[minmax(400px,490px)_1fr] lg:grid-rows-1 lg:gap-5 lg:p-5 print:block print:h-auto print:overflow-visible print:bg-paper print:p-0">
      {/* Mobile & tablet pane switcher */}
      <div className="mb-2.5 flex shrink-0 items-center justify-between gap-2 lg:hidden print:hidden">
        <div
          role="tablist"
          aria-label="Workspace view"
          className="flex flex-1 rounded-field border border-line bg-surface p-0.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mobilePane === "editor"}
            onClick={() => setMobilePane("editor")}
            className={tabClass(mobilePane === "editor")}
          >
            Edit
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mobilePane === "preview"}
            onClick={() => setMobilePane("preview")}
            className={tabClass(mobilePane === "preview")}
          >
            Preview
          </button>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="cursor-pointer rounded-field border border-line bg-surface px-3 py-2 text-xs font-medium text-ink hover:bg-page"
        >
          Print
        </button>
      </div>

      {/* Editor pane */}
      <div
        className={`min-h-0 flex-1 lg:block ${
          mobilePane === "editor" ? "block" : "hidden"
        } print:hidden`}
      >
        <InvoiceEditor
          invoice={invoice}
          onChange={(next) =>
            dispatch({ type: "REPLACE_INVOICE", invoice: next })
          }
          dispatch={dispatch}
        />
      </div>

      {/* Preview pane */}
      <div
        className={`min-h-0 flex-1 overflow-y-auto lg:block ${
          mobilePane === "preview" ? "block" : "hidden"
        } print:block print:overflow-visible`}
      >
        <InvoicePreview invoice={invoice} />
      </div>
    </div>
  );
}

export default App;
