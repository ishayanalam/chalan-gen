import type { ReactElement, ReactNode } from "react";

interface SectionProps {
  title: string;
  children: ReactNode;
  collapsible?: boolean;
  defaultOpen?: boolean;
}

const cardClass = "rounded-field border border-line bg-surface p-3";
const titleClass = "text-sm font-semibold text-ink";

export function Section({
  title,
  children,
  collapsible = false,
  defaultOpen = true,
}: SectionProps): ReactElement {
  if (collapsible) {
    return (
      <details open={defaultOpen} className={cardClass}>
        <summary className={`${titleClass} cursor-pointer`}>{title}</summary>
        <div className="mt-2">{children}</div>
      </details>
    );
  }

  return (
    <section className={cardClass}>
      <h2 className={`${titleClass} mb-2`}>{title}</h2>
      {children}
    </section>
  );
}
