import type { ReactElement } from "react";
import {
  THEME_COLOR_PRESETS,
  THEME_FONT_PRESETS,
  type ThemeOptions,
} from "../../../model/previewOptions";

interface PreviewThemePanelProps {
  theme: ThemeOptions;
  onChange: (changes: Partial<ThemeOptions>) => void;
}

export default function PreviewThemePanel({
  theme,
  onChange,
}: PreviewThemePanelProps): ReactElement {
  return (
    <div className="mt-2.5 space-y-3 border-t border-line pt-2.5">
      <div>
        <div className="mb-1.5 text-label font-medium text-muted">
          Accent Colour
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {THEME_COLOR_PRESETS.map((preset) => {
            const selected = theme.colorId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                title={preset.label}
                aria-label={preset.label}
                aria-pressed={selected}
                onClick={() => onChange({ colorId: preset.id })}
                className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border transition-transform ${
                  selected
                    ? "scale-110 border-ink ring-2 ring-brand-500/30"
                    : "border-ink/20 hover:scale-105"
                }`}
                style={{ backgroundColor: preset.hex }}
              >
                {selected && (
                  <span className="h-2 w-2 rounded-full bg-brand-ink shadow-xs" />
                )}
              </button>
            );
          })}

          <label
            className={`flex cursor-pointer items-center gap-1.5 rounded-field border px-2 py-1 text-xs ${
              theme.colorId === "custom"
                ? "border-brand-500 bg-brand-50 text-brand-700"
                : "border-line bg-surface text-ink hover:bg-page"
            }`}
          >
            <input
              type="color"
              value={theme.customColor}
              onChange={(e) =>
                onChange({
                  colorId: "custom",
                  customColor: e.target.value,
                })
              }
              className="h-4 w-4 cursor-pointer border-0 bg-transparent p-0"
            />
            <span>Custom</span>
          </label>
        </div>
      </div>

      <div>
        <div className="mb-1.5 text-label font-medium text-muted">Font</div>
        <div className="flex flex-wrap gap-1.5">
          {THEME_FONT_PRESETS.map((font) => {
            const selected = theme.fontId === font.id;
            return (
              <button
                key={font.id}
                type="button"
                aria-pressed={selected}
                onClick={() => onChange({ fontId: font.id })}
                className={`flex cursor-pointer items-center gap-1.5 rounded-field border px-2.5 py-1.5 text-xs transition-colors ${
                  selected
                    ? "border-brand-500 bg-brand-50 font-semibold text-brand-700"
                    : "border-line bg-surface text-ink hover:bg-page"
                }`}
              >
                <span
                  className="text-sm font-semibold"
                  style={{ fontFamily: font.fontFamily }}
                >
                  {font.sample}
                </span>
                <span>{font.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
