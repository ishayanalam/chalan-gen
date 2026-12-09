import type { ReactElement } from "react";
import { inputClass } from "../ui/inputClass";

interface TextAreaProps {
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  placeholder?: string;
  className?: string;
}

export function TextArea({
  value,
  onChange,
  rows = 2,
  placeholder,
  className = "",
}: TextAreaProps): ReactElement {
  return (
    <textarea
      className={`${inputClass} resize-none ${className}`}
      rows={rows}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
