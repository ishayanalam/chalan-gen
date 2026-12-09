import { useState, type ReactElement } from "react";
import {
  BACKGROUND_COLOR_PRESETS,
  BACKGROUND_PATTERN_PRESETS,
  DEFAULT_PREVIEW_OPTIONS,
  LAYOUT_PRESETS,
  SHOP_NAME_SIZE_OPTIONS,
  THEME_COLOR_PRESETS,
  THEME_FONT_PRESETS,
  getBackgroundStyle,
  resolveTheme,
  type BackgroundOptions,
  type InvoicePreviewOptions,
  type LayoutOptions,
  type LayoutVariant,
  type ThemeOptions,
} from "../../../model/previewOptions";

type OptionsTab = "theme" | "layout" | "background";

interface PreviewOptionsBarProps {
  options: InvoicePreviewOptions;
  onChange: (next: InvoicePreviewOptions) => void;
  onReset: () => void;
}

function LayoutThumbnail({
  variant,
}: {
  variant: LayoutVariant;
}): ReactElement {
  if (variant === "compact") {
    return (
      <div className="flex h-9 w-12 flex-col justify-between rounded border border-line bg-white p-1">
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
      <div className="flex h-9 w-12 flex-col justify-between overflow-hidden rounded border border-line bg-white">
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
    <div className="flex h-9 w-12 flex-col justify-between rounded border border-line bg-white p-1">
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

function isDefaultOptions(options: InvoicePreviewOptions): boolean {
  return (
    options.theme.colorId === DEFAULT_PREVIEW_OPTIONS.theme.colorId &&
    options.theme.customColor === DEFAULT_PREVIEW_OPTIONS.theme.customColor &&
    options.theme.fontId === DEFAULT_PREVIEW_OPTIONS.theme.fontId &&
    options.layout.variant === DEFAULT_PREVIEW_OPTIONS.layout.variant &&
    options.layout.shopNameSize ===
      DEFAULT_PREVIEW_OPTIONS.layout.shopNameSize &&
    options.background.color.toLowerCase() ===
      DEFAULT_PREVIEW_OPTIONS.background.color.toLowerCase() &&
    options.background.patternId ===
      DEFAULT_PREVIEW_OPTIONS.background.patternId
  );
}

export default function PreviewOptionsBar({
  options,
  onChange,
  onReset,
}: PreviewOptionsBarProps): ReactElement {
  const [activeTab, setActiveTab] = useState<OptionsTab | null>(null);

  const resolvedTheme = resolveTheme(options.theme);
  const currentFont =
    THEME_FONT_PRESETS.find((f) => f.id === options.theme.fontId) ??
    THEME_FONT_PRESETS[0];
  const currentLayout =
    LAYOUT_PRESETS.find((l) => l.id === options.layout.variant) ??
    LAYOUT_PRESETS[0];
  const currentPattern =
    BACKGROUND_PATTERN_PRESETS.find(
      (p) => p.id === options.background.patternId,
    ) ?? BACKGROUND_PATTERN_PRESETS[0];

  function toggleTab(tab: OptionsTab): void {
    setActiveTab((prev) => (prev === tab ? null : tab));
  }

  function updateTheme(changes: Partial<ThemeOptions>): void {
    onChange({ ...options, theme: { ...options.theme, ...changes } });
  }

  function updateLayout(changes: Partial<LayoutOptions>): void {
    onChange({ ...options, layout: { ...options.layout, ...changes } });
  }

  function updateBackground(changes: Partial<BackgroundOptions>): void {
    onChange({
      ...options,
      background: { ...options.background, ...changes },
    });
  }

  const tabButtonBase =
    "flex items-center gap-2 rounded-field border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer";

  return (
    <div className="mx-auto mb-3 w-full max-w-[210mm] rounded-field border border-line bg-surface p-2 print:hidden">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => toggleTab("theme")}
            aria-expanded={activeTab === "theme"}
            className={`${tabButtonBase} ${
              activeTab === "theme"
                ? "border-brand-500 bg-brand-50 text-brand-700"
                : "border-line bg-surface text-ink hover:bg-page"
            }`}
          >
            <span
              className="h-3 w-3 rounded-full border border-black/15"
              style={{ backgroundColor: resolvedTheme.accent }}
            />
            <span>Theme</span>
            <span className="text-muted">· {currentFont.label}</span>
          </button>

          <button
            type="button"
            onClick={() => toggleTab("layout")}
            aria-expanded={activeTab === "layout"}
            className={`${tabButtonBase} ${
              activeTab === "layout"
                ? "border-brand-500 bg-brand-50 text-brand-700"
                : "border-line bg-surface text-ink hover:bg-page"
            }`}
          >
            <span>Layout</span>
            <span className="text-muted">· {currentLayout.label}</span>
          </button>

          <button
            type="button"
            onClick={() => toggleTab("background")}
            aria-expanded={activeTab === "background"}
            className={`${tabButtonBase} ${
              activeTab === "background"
                ? "border-brand-500 bg-brand-50 text-brand-700"
                : "border-line bg-surface text-ink hover:bg-page"
            }`}
          >
            <span
              className="h-3 w-3 rounded-xs border border-black/20"
              style={getBackgroundStyle(options.background)}
            />
            <span>Background</span>
            <span className="text-muted">· {currentPattern.label}</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          {!isDefaultOptions(options) && (
            <button
              type="button"
              onClick={onReset}
              className="cursor-pointer rounded-field px-2 py-1 text-xs font-medium text-muted hover:bg-page hover:text-ink"
            >
              Reset
            </button>
          )}
          <button
            type="button"
            onClick={() => window.print()}
            className="cursor-pointer rounded-field border border-line bg-surface px-2.5 py-1 text-xs font-medium text-ink hover:bg-page"
          >
            Print
          </button>
        </div>
      </div>

      {activeTab === "theme" && (
        <div className="mt-2.5 space-y-3 border-t border-line pt-2.5">
          <div>
            <div className="mb-1.5 text-label font-medium text-muted">
              Accent Colour
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {THEME_COLOR_PRESETS.map((preset) => {
                const selected = options.theme.colorId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    title={preset.label}
                    aria-label={preset.label}
                    aria-pressed={selected}
                    onClick={() => updateTheme({ colorId: preset.id })}
                    className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border transition-transform ${
                      selected
                        ? "scale-110 border-ink ring-2 ring-brand-500/30"
                        : "border-black/15 hover:scale-105"
                    }`}
                    style={{ backgroundColor: preset.hex }}
                  >
                    {selected && (
                      <span className="h-2 w-2 rounded-full bg-white shadow-xs" />
                    )}
                  </button>
                );
              })}

              <label
                className={`flex cursor-pointer items-center gap-1.5 rounded-field border px-2 py-1 text-xs ${
                  options.theme.colorId === "custom"
                    ? "border-brand-500 bg-brand-50 text-brand-700"
                    : "border-line bg-surface text-ink hover:bg-page"
                }`}
              >
                <input
                  type="color"
                  value={options.theme.customColor}
                  onChange={(e) =>
                    updateTheme({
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
                const selected = options.theme.fontId === font.id;
                return (
                  <button
                    key={font.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => updateTheme({ fontId: font.id })}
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
      )}

      {activeTab === "layout" && (
        <div className="mt-2.5 space-y-3 border-t border-line pt-2.5">
          <div>
            <div className="mb-1.5 text-label font-medium text-muted">
              Invoice Layout
            </div>
            <div className="grid grid-cols-3 gap-2">
              {LAYOUT_PRESETS.map((preset) => {
                const selected = options.layout.variant === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => updateLayout({ variant: preset.id })}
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
                const selected = options.layout.shopNameSize === sizeOption.id;
                return (
                  <button
                    key={sizeOption.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() =>
                      updateLayout({ shopNameSize: sizeOption.id })
                    }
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
      )}

      {activeTab === "background" && (
        <div className="mt-2.5 space-y-3 border-t border-line pt-2.5">
          <div>
            <div className="mb-1.5 text-label font-medium text-muted">
              Pattern
            </div>
            <div className="grid grid-cols-6 gap-1.5">
              {BACKGROUND_PATTERN_PRESETS.map((pattern) => {
                const selected = options.background.patternId === pattern.id;
                return (
                  <button
                    key={pattern.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => updateBackground({ patternId: pattern.id })}
                    className={`flex cursor-pointer flex-col items-center gap-1 rounded-field border p-1.5 text-[11px] font-medium transition-colors ${
                      selected
                        ? "border-brand-500 bg-brand-50 text-brand-700"
                        : "border-line bg-surface text-ink hover:bg-page"
                    }`}
                  >
                    <span
                      className="h-6 w-full rounded-xs border border-black/15"
                      style={getBackgroundStyle({
                        color: options.background.color,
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
                  options.background.color.toLowerCase() ===
                  preset.hex.toLowerCase();
                return (
                  <button
                    key={preset.hex}
                    type="button"
                    title={preset.label}
                    aria-label={preset.label}
                    aria-pressed={selected}
                    onClick={() => updateBackground({ color: preset.hex })}
                    className={`flex cursor-pointer items-center gap-1.5 rounded-field border px-2 py-1 text-xs transition-colors ${
                      selected
                        ? "border-brand-500 bg-brand-50 font-medium text-brand-700"
                        : "border-line bg-surface text-ink hover:bg-page"
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-black/20"
                      style={{ backgroundColor: preset.hex }}
                    />
                    <span>{preset.label}</span>
                  </button>
                );
              })}

              <label className="flex cursor-pointer items-center gap-1.5 rounded-field border border-line bg-surface px-2 py-1 text-xs text-ink hover:bg-page">
                <input
                  type="color"
                  value={options.background.color}
                  onChange={(e) => updateBackground({ color: e.target.value })}
                  className="h-4 w-4 cursor-pointer border-0 bg-transparent p-0"
                />
                <span>Custom</span>
              </label>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
