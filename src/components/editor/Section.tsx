import type { ReactElement, ReactNode } from "react";

interface SectionProps {
  title: string;
  children: ReactNode;
  collapsible?: boolean;
  defaultOpen?: boolean;
  summaryText?: string;
  headerAction?: ReactNode;
  className?: string;
}

const cardClass =
  "rounded-field border border-line bg-surface p-2.5 sm:p-3";
const titleClass =
  "text-xs font-semibold uppercase tracking-wider text-ink";

export function Section({
  title,
  children,
  collapsible = false,
  defaultOpen = true,
  summaryText,
  headerAction,
  className = "",
}: SectionProps): ReactElement {
  if (collapsible) {
    return (
      <details
        open={defaultOpen}
        className={`group ${cardClass} ${className}`}
      >
        <summary className="flex cursor-pointer list-none items-center justify-between gap-2 select-none">
          <span className="flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="inline-block text-[10px] text-muted transition-transform group-open:rotate-90"
            >
              ▶
            </span>
            <span className={titleClass}>{title}</span>
          </span>
          {summaryText && (
            <span className="truncate text-xs text-muted">{summaryText}</span>
          )}
        </summary>
        <div className="mt-2.5 border-t border-line/70 pt-2.5">{children}</div>
      </details>
    );
  }

  return (
    <section className={`${cardClass} ${className}`}>
      <div className="mb-2 flex items-center justify-between gap-2">
        <h2 className={titleClass}>{title}</h2>
        {headerAction}
      </div>
      {children}
    </section>
  );
}
