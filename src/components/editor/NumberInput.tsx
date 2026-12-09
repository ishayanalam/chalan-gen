import type { ReactElement } from "react";
import { inputClass } from "../ui/inputClass";

interface NumberInputProps {
  value: number;
  onChange: (value: number) => void;
  placeholder?: string;
  ariaLabel?: string;
  className?: string;
}

export function NumberInput({
  value,
  onChange,
  placeholder,
  ariaLabel,
  className = "",
}: NumberInputProps): ReactElement {
  return (
    <input
      className={`${inputClass} text-right tabular-nums ${className}`}
      type="number"
      inputMode="decimal"
      step="any"
      min="0"
      value={value}
      placeholder={placeholder}
      aria-label={ariaLabel}
      onFocus={(e) => e.currentTarget.select()}
      onChange={(e) => onChange(Number(e.target.value))}
    />
  );
}
