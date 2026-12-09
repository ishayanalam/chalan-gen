import type { Dispatch, ReactElement } from "react";
import type { InvoiceAction } from "../../model/reducer";
import type { LineItem } from "../../model/types";
import { ItemRow } from "./ItemRow";
import { Section } from "./Section";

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

  const itemCountLabel =
    items.length > 0 ? (
      <span className="text-xs font-medium text-muted">
        {items.length} {items.length === 1 ? "item" : "items"}
      </span>
    ) : undefined;

  return (
    <Section title="Items" headerAction={itemCountLabel}>
      {items.length === 0 ? (
        <div className="rounded-field border border-dashed border-line bg-page/60 px-3 py-4 text-center">
          <p className="text-sm text-muted">
            No items yet, add your first item
          </p>
          <button
            type="button"
            onClick={addItem}
            className="mt-2 cursor-pointer rounded-field bg-brand-600 px-3 py-1.5 text-xs font-semibold text-brand-ink transition-colors hover:bg-brand-700"
          >
            + Add item
          </button>
        </div>
      ) : (
        <div className="space-y-1.5">
          <div className="hidden text-label font-medium text-muted sm:grid sm:grid-cols-[20px_minmax(0,1fr)_84px_64px_72px_32px] sm:items-center sm:gap-1.5">
            <span className="text-center">#</span>
            <span>Item</span>
            <span className="text-right">Price</span>
            <span className="text-right">Qty</span>
            <span className="text-right">Total</span>
            <span />
          </div>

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

          <div className="pt-1">
            <button
              type="button"
              className="cursor-pointer rounded-field bg-brand-600 px-3 py-1.5 text-xs font-semibold text-brand-ink transition-colors hover:bg-brand-700"
              onClick={addItem}
            >
              + Add item
            </button>
          </div>
        </div>
      )}
    </Section>
  );
}
