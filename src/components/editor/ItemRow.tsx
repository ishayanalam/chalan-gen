import type { ReactElement } from "react";
import type { LineItem } from "../../model/types";
import { TextInput } from "./TextInput";
import { NumberInput } from "./NumberInput";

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
  return (
    <div className="flex gap-2">
      <span className="w-6 pt-1 text-center">{index + 1}</span>

      <TextInput
        className="flex-1"
        placeholder="Product"
        value={item.productName}
        onChange={(productName) => onChange({ ...item, productName })}
      />

      <NumberInput
        className="w-24"
        value={item.unitPrice}
        onChange={(unitPrice) => onChange({ ...item, unitPrice })}
      />

      <NumberInput
        className="w-20"
        value={item.quantity}
        onChange={(quantity) => onChange({ ...item, quantity })}
      />

      <button type="button" className="px-2 text-red-600" onClick={onRemove}>
        ✕
      </button>
    </div>
  );
}
