import type { ReactElement } from "react";
import { inputClass } from "../ui/inputClass";

interface NumberInputProps {
  value: number;
  onChange: (value: number) => void;
  className?: string;
}

export function NumberInput({
  value,
  onChange,
  className = "",
}: NumberInputProps): ReactElement {
  return (
    <input
      className={`${inputClass} text-right tabular-nums ${className}`}
      type="number"
      step="any"
      min="0"
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
    />
  );
}
