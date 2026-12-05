import type { Dispatch, ReactElement } from "react";
import type { LineItem } from "../../model/types";
import type { InvoiceAction } from "../../model/reducer";
import { ItemRow } from "./ItemRow";

interface ItemsEditorProps {
  items: readonly LineItem[];
  dispatch: Dispatch<InvoiceAction>;
}

export default function ItemsEditor({
  items,
  dispatch,
}: ItemsEditorProps): ReactElement {
  function addItem(): void {
    dispatch({
      type: "ADD_ITEM",
      item: {
        id: crypto.randomUUID(),
        productName: "",
        unitPrice: 0,
        quantity: 1,
      },
    });
  }
  return (
    <section className="space-y-2">
      <h2 className="font-semibold">Items</h2>

      {items.map((item, index) => (
        <ItemRow
          key={item.id}
          item={item}
          index={index}
          onChange={(updated) =>
            dispatch({ type: "UPDATE_ITEM", item: updated })
          }
          onRemove={() => dispatch({ type: "REMOVE_ITEM", id: item.id })}
        />
      ))}

      <button
        type="button"
        className="rounded-field bg-brand-600 px-3 py-1 text-sm font-medium text-white hover:bg-brand-700"
        onClick={addItem}
      >
        + Add item
      </button>
    </section>
  );
}
