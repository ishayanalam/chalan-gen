import type { ReactElement } from "react";
import {
  BACKGROUND_COLOR_PRESETS,
  BACKGROUND_PATTERN_PRESETS,
  getBackgroundStyle,
  type BackgroundOptions,
} from "../../../model/previewOptions";

interface PreviewBackgroundPanelProps {
  background: BackgroundOptions;
  onChange: (changes: Partial<BackgroundOptions>) => void;
}

export default function PreviewBackgroundPanel({
  background,
  onChange,
}: PreviewBackgroundPanelProps): ReactElement {
  return (
    <div className="mt-2.5 space-y-3 border-t border-line pt-2.5">
      <div>
        <div className="mb-1.5 text-label font-medium text-muted">Pattern</div>
        <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-6">
          {BACKGROUND_PATTERN_PRESETS.map((pattern) => {
            const selected = background.patternId === pattern.id;
            return (
              <button
                key={pattern.id}
                type="button"
                aria-pressed={selected}
                onClick={() => onChange({ patternId: pattern.id })}
                className={`flex cursor-pointer flex-col items-center gap-1 rounded-field border p-1.5 text-[11px] font-medium transition-colors ${
                  selected
                    ? "border-brand-500 bg-brand-50 text-brand-700"
                    : "border-line bg-surface text-ink hover:bg-page"
                }`}
              >
                <span
                  className="h-6 w-full rounded-xs border border-ink/20"
                  style={getBackgroundStyle({
                    color: background.color,
                    patternId: pattern.id,
                  })}
                />
                <span className="truncate">{pattern.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="mb-1.5 text-label font-medium text-muted">
          Solid Colour
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {BACKGROUND_COLOR_PRESETS.map((preset) => {
            const selected =
              background.color.toLowerCase() === preset.hex.toLowerCase();
            return (
              <button
                key={preset.hex}
                type="button"
                title={preset.label}
                aria-label={preset.label}
                aria-pressed={selected}
                onClick={() => onChange({ color: preset.hex })}
                className={`flex cursor-pointer items-center gap-1.5 rounded-field border px-2 py-1 text-xs transition-colors ${
                  selected
                    ? "border-brand-500 bg-brand-50 font-medium text-brand-700"
                    : "border-line bg-surface text-ink hover:bg-page"
                }`}
              >
                <span
                  className="h-3.5 w-3.5 rounded-full border border-ink/25"
                  style={{ backgroundColor: preset.hex }}
                />
                <span>{preset.label}</span>
              </button>
            );
          })}

          <label className="flex cursor-pointer items-center gap-1.5 rounded-field border border-line bg-surface px-2 py-1 text-xs text-ink hover:bg-page">
            <input
              type="color"
              value={background.color}
              onChange={(e) => onChange({ color: e.target.value })}
              className="h-4 w-4 cursor-pointer border-0 bg-transparent p-0"
            />
            <span>Custom</span>
          </label>
        </div>
      </div>
    </div>
  );
}
