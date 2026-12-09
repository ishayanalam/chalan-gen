import { useEffect, useState, type ReactElement } from "react";

interface ConfirmButtonProps {
  label: string;
  confirmLabel?: string;
  ariaLabel: string;
  onConfirm: () => void;
  tabIndex?: number;
  className?: string;
}

export function ConfirmButton({
  label,
  confirmLabel = "Delete?",
  ariaLabel,
  onConfirm,
  tabIndex,
  className = "",
}: ConfirmButtonProps): ReactElement {
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (!armed) return;
    const timer = window.setTimeout(() => setArmed(false), 3000);
    return () => window.clearTimeout(timer);
  }, [armed]);

  if (armed) {
    return (
      <button
        type="button"
        aria-label={`Confirm ${ariaLabel}`}
        onClick={() => {
          setArmed(false);
          onConfirm();
        }}
        onBlur={() => setArmed(false)}
        onKeyDown={(e) => {
          if (e.key === "Escape") setArmed(false);
        }}
        className={`cursor-pointer rounded-field bg-danger px-2 py-1 text-xs font-semibold text-brand-ink transition-colors hover:bg-danger/90 ${className}`}
      >
        {confirmLabel}
      </button>
    );
  }

  return (
    <button
      type="button"
      tabIndex={tabIndex}
      aria-label={ariaLabel}
      title={ariaLabel}
      onClick={() => setArmed(true)}
      className={`cursor-pointer rounded-field px-2 py-1 text-xs font-medium text-muted transition-colors hover:bg-danger/10 hover:text-danger ${className}`}
    >
      {label}
    </button>
  );
}
