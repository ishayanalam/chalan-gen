import type { ReactElement } from "react";
import { formatTaka } from "../../helpers/format";
import { calculateLineTotal } from "../../model/calc";
import type { LineItem } from "../../model/types";
import { ConfirmButton } from "./ConfirmButton";
import { NumberInput } from "./NumberInput";
import { TextInput } from "./TextInput";

interface ItemRowProps {
  item: LineItem;
  index: number;
  onChange: (item: LineItem) => void;
  onRemove: () => void;
}

export function ItemRow({
  item,
  index,
  onChange,
  onRemove,
}: ItemRowProps): ReactElement {
  const lineTotal = formatTaka(calculateLineTotal(item));
  const itemLabel = item.productName.trim() || `item ${index + 1}`;

  return (
    <div className="rounded-field border border-line/80 bg-page/40 p-2 sm:border-0 sm:bg-transparent sm:p-0">
      <div className="flex items-center gap-1.5 sm:grid sm:grid-cols-[20px_minmax(0,1fr)_84px_64px_72px_auto]">
        <span className="w-5 shrink-0 text-center text-xs font-medium text-muted">
          {index + 1}
        </span>

        <TextInput
          className="min-w-0 flex-1 sm:w-full"
          placeholder="Item or product name"
          ariaLabel={`Product name for row ${index + 1}`}
          value={item.productName}
          onChange={(productName) => onChange({ ...item, productName })}
        />

        <NumberInput
          className="hidden sm:block sm:w-full"
          placeholder="0.00"
          ariaLabel={`Unit price for ${itemLabel}`}
          value={item.unitPrice}
          onChange={(unitPrice) => onChange({ ...item, unitPrice })}
        />

        <NumberInput
          className="hidden sm:block sm:w-full"
          placeholder="1"
          ariaLabel={`Quantity for ${itemLabel}`}
          value={item.quantity}
          onChange={(quantity) => onChange({ ...item, quantity })}
        />

        <span className="hidden text-right text-xs font-medium tabular-nums text-ink sm:block">
          {lineTotal}
        </span>

        <div className="flex justify-end">
          <ConfirmButton
            label="✕"
            confirmLabel="Delete?"
            ariaLabel={`Remove ${itemLabel}`}
            tabIndex={-1}
            onConfirm={onRemove}
          />
        </div>
      </div>

      {/* Mobile price / qty / line total row */}
      <div className="mt-1.5 grid grid-cols-[1fr_84px_auto] items-center gap-2 pl-6 sm:hidden">
        <label className="flex items-center gap-1.5 text-xs text-muted">
          <span>Price</span>
          <NumberInput
            className="w-full"
            placeholder="0.00"
            ariaLabel={`Unit price for ${itemLabel}`}
            value={item.unitPrice}
            onChange={(unitPrice) => onChange({ ...item, unitPrice })}
          />
        </label>

        <label className="flex items-center gap-1.5 text-xs text-muted">
          <span>Qty</span>
          <NumberInput
            className="w-full"
            placeholder="1"
            ariaLabel={`Quantity for ${itemLabel}`}
            value={item.quantity}
            onChange={(quantity) => onChange({ ...item, quantity })}
          />
        </label>

        <span className="text-right text-xs font-semibold tabular-nums text-ink">
          ৳{lineTotal}
        </span>
      </div>
    </div>
  );
}
