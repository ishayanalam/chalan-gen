import type { CSSProperties } from "react";

export type ThemeColorId =
  | "slate"
  | "teal"
  | "navy"
  | "emerald"
  | "burgundy"
  | "amber"
  | "indigo"
  | "custom";

export type ThemeFontId = "sans" | "serif" | "mono" | "geometric" | "editorial";

export type LayoutVariant = "classic" | "compact" | "modern";

export type ShopNameSize = "auto" | "sm" | "md" | "lg";

export type BackgroundPatternId =
  | "none"
  | "dots"
  | "grid"
  | "lines"
  | "diagonal"
  | "crosshatch";

export interface ThemeOptions {
  colorId: ThemeColorId;
  customColor: string;
  fontId: ThemeFontId;
}

export interface LayoutOptions {
  variant: LayoutVariant;
  shopNameSize: ShopNameSize;
}

export interface BackgroundOptions {
  color: string;
  patternId: BackgroundPatternId;
}

export interface InvoicePreviewOptions {
  theme: ThemeOptions;
  layout: LayoutOptions;
  background: BackgroundOptions;
}

export interface ThemeColorPreset {
  id: Exclude<ThemeColorId, "custom">;
  label: string;
  hex: string;
}

export interface ThemeFontPreset {
  id: ThemeFontId;
  label: string;
  sample: string;
  fontFamily: string;
}

export interface LayoutPreset {
  id: LayoutVariant;
  label: string;
  description: string;
}

export interface BackgroundColorPreset {
  label: string;
  hex: string;
}

export interface BackgroundPatternPreset {
  id: BackgroundPatternId;
  label: string;
}

export const THEME_COLOR_PRESETS: readonly ThemeColorPreset[] = [
  { id: "slate", label: "Classic Slate", hex: "#1e293b" },
  { id: "teal", label: "Teal", hex: "#0d9488" },
  { id: "navy", label: "Royal Navy", hex: "#1d4ed8" },
  { id: "emerald", label: "Emerald", hex: "#047857" },
  { id: "burgundy", label: "Burgundy", hex: "#9f1239" },
  { id: "amber", label: "Warm Amber", hex: "#b45309" },
  { id: "indigo", label: "Indigo", hex: "#4338ca" },
];

export const THEME_FONT_PRESETS: readonly ThemeFontPreset[] = [
  {
    id: "sans",
    label: "Clean Sans",
    sample: "Aa",
    fontFamily: '"Inter", ui-sans-serif, system-ui, -apple-system, sans-serif',
  },
  {
    id: "serif",
    label: "Classic Serif",
    sample: "Aa",
    fontFamily: 'Georgia, "Times New Roman", Cambria, serif',
  },
  {
    id: "geometric",
    label: "Modern Humanist",
    sample: "Aa",
    fontFamily: '"Trebuchet MS", "Segoe UI", system-ui, sans-serif',
  },
  {
    id: "editorial",
    label: "Editorial",
    sample: "Aa",
    fontFamily: '"Palatino Linotype", "Book Antiqua", Palatino, Georgia, serif',
  },
  {
    id: "mono",
    label: "Receipt Mono",
    sample: "Aa",
    fontFamily: 'ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace',
  },
];

export const LAYOUT_PRESETS: readonly LayoutPreset[] = [
  {
    id: "classic",
    label: "Classic",
    description: "Centered header, split info, bordered table",
  },
  {
    id: "compact",
    label: "Compact",
    description: "Dense single-row header, fits more items",
  },
  {
    id: "modern",
    label: "Modern",
    description: "Bold accent banner, card blocks, clean rows",
  },
];

export const SHOP_NAME_SIZE_OPTIONS: readonly {
  id: ShopNameSize;
  label: string;
}[] = [
  { id: "auto", label: "Auto" },
  { id: "sm", label: "Small" },
  { id: "md", label: "Medium" },
  { id: "lg", label: "Large" },
];

export const BACKGROUND_COLOR_PRESETS: readonly BackgroundColorPreset[] = [
  { label: "Pure White", hex: "#ffffff" },
  { label: "Warm Ivory", hex: "#fdfbf7" },
  { label: "Cool Slate", hex: "#f8fafc" },
  { label: "Mint Mist", hex: "#f2faf6" },
  { label: "Soft Rose", hex: "#fdf5f6" },
  { label: "Warm Sand", hex: "#faf6ed" },
];

export const BACKGROUND_PATTERN_PRESETS: readonly BackgroundPatternPreset[] = [
  { id: "none", label: "Solid" },
  { id: "dots", label: "Dots" },
  { id: "grid", label: "Grid" },
  { id: "lines", label: "Ledger Lines" },
  { id: "diagonal", label: "Diagonal" },
  { id: "crosshatch", label: "Crosshatch" },
];

export const DEFAULT_PREVIEW_OPTIONS: InvoicePreviewOptions = {
  theme: {
    colorId: "slate",
    customColor: "#0d9488",
    fontId: "sans",
  },
  layout: {
    variant: "classic",
    shopNameSize: "auto",
  },
  background: {
    color: "#ffffff",
    patternId: "none",
  },
};

function parseHexColor(hex: string): [number, number, number] | null {
  const normalized = hex.trim().replace(/^#/, "");
  if (/^[0-9a-fA-F]{3}$/.test(normalized)) {
    const r = parseInt(normalized[0] + normalized[0], 16);
    const g = parseInt(normalized[1] + normalized[1], 16);
    const b = parseInt(normalized[2] + normalized[2], 16);
    return [r, g, b];
  }
  if (/^[0-9a-fA-F]{6}$/.test(normalized)) {
    const r = parseInt(normalized.slice(0, 2), 16);
    const g = parseInt(normalized.slice(2, 4), 16);
    const b = parseInt(normalized.slice(4, 6), 16);
    return [r, g, b];
  }
  return null;
}

export function isDarkColor(hex: string): boolean {
  const rgb = parseHexColor(hex);
  if (!rgb) return false;
  const [r, g, b] = rgb;
  // Relative luminance heuristic (YIQ)
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness < 140;
}

export interface ResolvedTheme {
  accent: string;
  accentContrast: string;
  accentSoft: string;
  accentBorder: string;
  fontFamily: string;
}

export function resolveTheme(theme: ThemeOptions): ResolvedTheme {
  const preset = THEME_COLOR_PRESETS.find((item) => item.id === theme.colorId);
  const accent =
    theme.colorId === "custom"
      ? parseHexColor(theme.customColor)
        ? theme.customColor
        : "#0d9488"
      : (preset?.hex ?? "#1e293b");

  const rgb = parseHexColor(accent) ?? [30, 41, 59];
  const [r, g, b] = rgb;
  const fontPreset =
    THEME_FONT_PRESETS.find((item) => item.id === theme.fontId) ??
    THEME_FONT_PRESETS[0];

  return {
    accent,
    accentContrast: isDarkColor(accent) ? "#ffffff" : "#111827",
    accentSoft: `rgba(${r}, ${g}, ${b}, 0.08)`,
    accentBorder: `rgba(${r}, ${g}, ${b}, 0.25)`,
    fontFamily: fontPreset.fontFamily,
  };
}

export function getBackgroundStyle(background: BackgroundOptions): CSSProperties {
  const darkBg = isDarkColor(background.color);
  const stroke = darkBg ? "rgba(255, 255, 255, 0.12)" : "rgba(15, 23, 42, 0.075)";
  const subtleStroke = darkBg
    ? "rgba(255, 255, 255, 0.08)"
    : "rgba(15, 23, 42, 0.055)";

  const base: CSSProperties = {
    backgroundColor: background.color,
  };

  switch (background.patternId) {
    case "none":
      return base;
    case "dots":
      return {
        ...base,
        backgroundImage: `radial-gradient(${stroke} 1.25px, transparent 1.25px)`,
        backgroundSize: "16px 16px",
      };
    case "grid":
      return {
        ...base,
        backgroundImage: `linear-gradient(to right, ${subtleStroke} 1px, transparent 1px), linear-gradient(to bottom, ${subtleStroke} 1px, transparent 1px)`,
        backgroundSize: "20px 20px",
      };
    case "lines":
      return {
        ...base,
        backgroundImage: `linear-gradient(to bottom, ${subtleStroke} 1px, transparent 1px)`,
        backgroundSize: "100% 24px",
      };
    case "diagonal":
      return {
        ...base,
        backgroundImage: `repeating-linear-gradient(-45deg, ${subtleStroke}, ${subtleStroke} 1px, transparent 1px, transparent 12px)`,
      };
    case "crosshatch":
      return {
        ...base,
        backgroundImage: `repeating-linear-gradient(45deg, ${subtleStroke} 0, ${subtleStroke} 1px, transparent 1px, transparent 14px), repeating-linear-gradient(-45deg, ${subtleStroke} 0, ${subtleStroke} 1px, transparent 1px, transparent 14px)`,
      };
  }
}
