import type { ReactElement, ReactNode } from "react";

interface FieldProps {
  label: string;
  children: ReactNode;
  className?: string;
}

export function Field({
  label,
  children,
  className = "",
}: FieldProps): ReactElement {
  return (
    <label className={`block space-y-0.5 ${className}`}>
      <span className="text-label font-medium text-muted">{label}</span>
      {children}
    </label>
  );
}
