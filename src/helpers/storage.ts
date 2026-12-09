import type { Organization } from "../model/types";
import {
  BACKGROUND_PATTERN_PRESETS,
  DEFAULT_PREVIEW_OPTIONS,
  LAYOUT_PRESETS,
  SHOP_NAME_SIZE_OPTIONS,
  THEME_COLOR_PRESETS,
  THEME_FONT_PRESETS,
  type InvoicePreviewOptions,
} from "../model/previewOptions";

// Bump v1 to v2 if the Organization type ever changes shape
const KEY = "chalan-gen:organization:v1";
const PREVIEW_OPTIONS_KEY = "chalan-gen:preview-options:v1";

// Saved data can be old, edited or broken, so check it before trusting it
function isOrganization(value: unknown): value is Organization {
  return (
    typeof value === "object" &&
    value !== null &&
    "name" in value &&
    typeof value.name === "string" &&
    "details" in value &&
    typeof value.details === "string" &&
    "logo" in value &&
    (value.logo === null || typeof value.logo === "string")
  );
}

export function loadOrganization(): Organization | null {
  try {
    const text = localStorage.getItem(KEY);
    if (text === null) return null;
    const data: unknown = JSON.parse(text);
    return isOrganization(data) ? data : null;
  } catch {
    return null; // broken JSON or storage blocked
  }
}

export function saveOrganization(organization: Organization): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(organization));
  } catch {
    // Storage full or blocked: ignore it, the app still works
  }
}

const VALID_THEME_COLOR_IDS = new Set<string>([
  ...THEME_COLOR_PRESETS.map((p) => p.id),
  "custom",
]);
const VALID_THEME_FONT_IDS = new Set<string>(
  THEME_FONT_PRESETS.map((p) => p.id),
);
const VALID_LAYOUT_IDS = new Set<string>(LAYOUT_PRESETS.map((p) => p.id));
const VALID_SHOP_NAME_SIZES = new Set<string>(
  SHOP_NAME_SIZE_OPTIONS.map((p) => p.id),
);
const VALID_PATTERN_IDS = new Set<string>(
  BACKGROUND_PATTERN_PRESETS.map((p) => p.id),
);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isPreviewOptions(value: unknown): value is InvoicePreviewOptions {
  if (!isRecord(value)) return false;
  const { theme, layout, background } = value;
  if (!isRecord(theme) || !isRecord(layout) || !isRecord(background)) {
    return false;
  }

  return (
    typeof theme.colorId === "string" &&
    VALID_THEME_COLOR_IDS.has(theme.colorId) &&
    typeof theme.customColor === "string" &&
    typeof theme.fontId === "string" &&
    VALID_THEME_FONT_IDS.has(theme.fontId) &&
    typeof layout.variant === "string" &&
    VALID_LAYOUT_IDS.has(layout.variant) &&
    typeof layout.shopNameSize === "string" &&
    VALID_SHOP_NAME_SIZES.has(layout.shopNameSize) &&
    typeof background.color === "string" &&
    typeof background.patternId === "string" &&
    VALID_PATTERN_IDS.has(background.patternId)
  );
}

export function loadPreviewOptions(): InvoicePreviewOptions {
  try {
    const text = localStorage.getItem(PREVIEW_OPTIONS_KEY);
    if (text === null) return DEFAULT_PREVIEW_OPTIONS;
    const data: unknown = JSON.parse(text);
    return isPreviewOptions(data) ? data : DEFAULT_PREVIEW_OPTIONS;
  } catch {
    return DEFAULT_PREVIEW_OPTIONS;
  }
}

export function savePreviewOptions(options: InvoicePreviewOptions): void {
  try {
    localStorage.setItem(PREVIEW_OPTIONS_KEY, JSON.stringify(options));
  } catch {
    // Storage full or blocked: ignore it, the app still works
  }
}
