import type { Invoice, LineItem } from "./types";

type EditableField = Exclude<keyof LineItem, "id">;

// One variant per editable field, so the value type always matches the field
type ItemUpdate = {
  [K in EditableField]: { field: K; value: LineItem[K] };
}[EditableField];

export type InvoiceAction =
  | { type: "REPLACE_INVOICE"; invoice: Invoice }
  | { type: "ADD_ITEM"; id: string }
  | { type: "REMOVE_ITEM"; id: string }
  | { type: "UPDATE_ITEM"; id: string; update: ItemUpdate };

function assertNever(value: never): never {
  throw new Error(`Unhandled action: ${JSON.stringify(value)}`);
}

export function invoiceReducer(state: Invoice, action: InvoiceAction): Invoice {
  switch (action.type) {
    case "REPLACE_INVOICE":
      return action.invoice;

    case "ADD_ITEM":
      return {
        ...state,
        items: [
          ...state.items,
          { id: action.id, productName: "", unitPrice: 0, quantity: 1 },
        ],
      };

    case "REMOVE_ITEM":
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.id),
      };

    case "UPDATE_ITEM":
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.id
            ? { ...item, [action.update.field]: action.update.value }
            : item,
        ),
      };

    default:
      return assertNever(action);
  }
}