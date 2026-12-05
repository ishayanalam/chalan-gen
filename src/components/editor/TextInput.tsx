import type { ReactElement } from "react";

interface TextInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function TextInput({
  value,
  onChange,
  placeholder,
  className = "",
}: TextInputProps): ReactElement {
  return (
    <input
      className={`rounded border px-2 py-1 ${className}`}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}