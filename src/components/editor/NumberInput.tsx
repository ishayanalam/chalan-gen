import type { ReactElement } from "react";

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
      className={`rounded border px-2 py-1 text-right ${className}`}
      type="number"
      step="any"
      min="0"
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
    />
  );
}