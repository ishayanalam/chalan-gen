import type { ReactElement } from "react";
import {
  LAYOUT_PRESETS,
  SHOP_NAME_SIZE_OPTIONS,
  type LayoutOptions,
  type LayoutVariant,
} from "../../../model/previewOptions";

interface PreviewLayoutPanelProps {
  layout: LayoutOptions;
  onChange: (changes: Partial<LayoutOptions>) => void;
}

function LayoutThumbnail({ variant }: { variant: LayoutVariant }): ReactElement {
  if (variant === "compact") {
    return (
      <div className="flex h-9 w-12 flex-col justify-between rounded border border-line bg-paper p-1">
        <div className="flex items-center justify-between gap-1">
          <div className="flex items-center gap-0.5">
            <span className="h-2 w-2 rounded-xs bg-ink/30" />
            <span className="h-1.5 w-4 rounded-xs bg-ink/60" />
          </div>
          <span className="h-1 w-2.5 rounded-xs bg-ink/25" />
        </div>
        <div className="h-1 w-full rounded-xs bg-ink/15" />
        <div className="space-y-0.5">
          <div className="h-1 w-full rounded-xs bg-ink/25" />
          <div className="h-1 w-full rounded-xs bg-ink/15" />
          <div className="h-1 w-full rounded-xs bg-ink/15" />
        </div>
      </div>
    );
  }

  if (variant === "modern") {
    return (
      <div className="flex h-9 w-12 flex-col justify-between overflow-hidden rounded border border-line bg-paper">
        <div className="h-1 w-full bg-brand-600" />
        <div className="flex flex-1 flex-col justify-between p-1">
          <div className="flex items-start justify-between">
            <span className="h-2 w-5 rounded-xs bg-brand-600/80" />
            <span className="h-2 w-2 rounded-xs bg-ink/25" />
          </div>
          <div className="grid grid-cols-2 gap-0.5">
            <span className="h-1.5 rounded-xs bg-ink/10" />
            <span className="h-1.5 rounded-xs bg-ink/10" />
          </div>
          <div className="h-2 w-full rounded-xs bg-brand-600/20" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-9 w-12 flex-col justify-between rounded border border-line bg-paper p-1">
      <div className="flex items-center justify-between">
        <span className="h-2 w-2 rounded-xs bg-ink/25" />
        <span className="h-1.5 w-4 rounded-xs bg-ink/60" />
        <span className="h-2 w-2" />
      </div>
      <div className="flex justify-between">
        <span className="h-1.5 w-4 rounded-xs bg-ink/20" />
        <span className="h-1.5 w-3 rounded-xs bg-ink/20" />
      </div>
      <div className="h-2.5 w-full rounded-xs border border-ink/20 bg-ink/5" />
    </div>
  );
}

export default function PreviewLayoutPanel({
  layout,
  onChange,
}: PreviewLayoutPanelProps): ReactElement {
  return (
    <div className="mt-2.5 space-y-3 border-t border-line pt-2.5">
      <div>
        <div className="mb-1.5 text-label font-medium text-muted">
          Invoice Layout
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {LAYOUT_PRESETS.map((preset) => {
            const selected = layout.variant === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={selected}
                onClick={() => onChange({ variant: preset.id })}
                className={`flex cursor-pointer items-center gap-2.5 rounded-field border p-2 text-left transition-colors ${
                  selected
                    ? "border-brand-500 bg-brand-50/70 ring-1 ring-brand-500/30"
                    : "border-line bg-surface hover:bg-page"
                }`}
              >
                <LayoutThumbnail variant={preset.id} />
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-ink">
                    {preset.label}
                  </div>
                  <div className="text-[11px] leading-tight text-muted">
                    {preset.description}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-label font-medium text-muted">
          Shop Name Size
        </span>
        <div className="flex items-center gap-1">
          {SHOP_NAME_SIZE_OPTIONS.map((sizeOption) => {
            const selected = layout.shopNameSize === sizeOption.id;
            return (
              <button
                key={sizeOption.id}
                type="button"
                aria-pressed={selected}
                onClick={() => onChange({ shopNameSize: sizeOption.id })}
                className={`cursor-pointer rounded-field border px-2.5 py-1 text-xs font-medium transition-colors ${
                  selected
                    ? "border-brand-500 bg-brand-50 text-brand-700"
                    : "border-line bg-surface text-ink hover:bg-page"
                }`}
              >
                {sizeOption.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
