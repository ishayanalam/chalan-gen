import type { Invoice, LineItem } from "./types";

export type InvoiceAction =
  | { type: "REPLACE_INVOICE"; invoice: Invoice }
  | { type: "ADD_ITEM"; item: LineItem }
  | { type: "UPDATE_ITEM"; item: LineItem }
  | { type: "REMOVE_ITEM"; id: string };

export function invoiceReducer(state: Invoice, action: InvoiceAction): Invoice {
  switch (action.type) {
    case "REPLACE_INVOICE":
      return action.invoice;

    case "ADD_ITEM":
      return { ...state, items: [...state.items, action.item] };

    case "UPDATE_ITEM":
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.item.id ? action.item : item,
        ),
      };

    case "REMOVE_ITEM":
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.id),
      };

    default: {
      // If you add an action and forget to handle it, TypeScript errors here
      const unhandled: never = action;
      return unhandled;
    }
  }
}
