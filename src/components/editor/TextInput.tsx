import type { ReactElement } from "react";
import { inputClass } from "../ui/inputClass";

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
      className={`${inputClass} ${className}`}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
