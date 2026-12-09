import type { ReactElement } from "react";

export type SummaryTone = "default" | "danger" | "success";

const toneClass: Record<SummaryTone, string> = {
  default: "text-ink",
  danger: "text-danger",
  success: "text-success",
};

interface SummaryRowProps {
  label: string;
  value: string;
  tone?: SummaryTone;
  bold?: boolean;
}

export function SummaryRow({
  label,
  value,
  tone = "default",
  bold = false,
}: SummaryRowProps): ReactElement {
  return (
    <div
      className={`flex justify-between text-sm ${toneClass[tone]} ${bold ? "font-semibold" : ""}`}
    >
      <span>{label}</span>
      <span className="tabular-nums">{value}</span>
    </div>
  );
}
