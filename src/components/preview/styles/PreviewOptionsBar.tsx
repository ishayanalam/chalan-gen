import { useState, type ReactElement } from "react";
import {
  BACKGROUND_PATTERN_PRESETS,
  DEFAULT_PREVIEW_OPTIONS,
  LAYOUT_PRESETS,
  THEME_FONT_PRESETS,
  getBackgroundStyle,
  resolveTheme,
  type InvoicePreviewOptions,
} from "../../../model/previewOptions";
import PreviewBackgroundPanel from "./PreviewBackgroundPanel";
import PreviewLayoutPanel from "./PreviewLayoutPanel";
import PreviewThemePanel from "./PreviewThemePanel";

type OptionsTab = "theme" | "layout" | "background";

interface PreviewOptionsBarProps {
  options: InvoicePreviewOptions;
  onChange: (next: InvoicePreviewOptions) => void;
  onReset: () => void;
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
              className="h-3 w-3 rounded-full border border-ink/20"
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
              className="h-3 w-3 rounded-xs border border-ink/25"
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
            className="hidden cursor-pointer rounded-field border border-line bg-surface px-2.5 py-1 text-xs font-medium text-ink hover:bg-page lg:inline-block"
          >
            Print
          </button>
        </div>
      </div>

      {activeTab === "theme" && (
        <PreviewThemePanel
          theme={options.theme}
          onChange={(changes) =>
            onChange({ ...options, theme: { ...options.theme, ...changes } })
          }
        />
      )}

      {activeTab === "layout" && (
        <PreviewLayoutPanel
          layout={options.layout}
          onChange={(changes) =>
            onChange({ ...options, layout: { ...options.layout, ...changes } })
          }
        />
      )}

      {activeTab === "background" && (
        <PreviewBackgroundPanel
          background={options.background}
          onChange={(changes) =>
            onChange({
              ...options,
              background: { ...options.background, ...changes },
            })
          }
        />
      )}
    </div>
  );
}
