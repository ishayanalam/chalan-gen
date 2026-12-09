import {
  isDarkColor,
  type LayoutVariant,
  type ResolvedTheme,
  type ShopNameSize,
} from "../../../model/previewOptions";

export interface SheetPalette {
  ink: string;
  muted: string;
  border: string;
  surfaceTint: string;
  rowStripe: string;
  accentText: string;
}

export function getSheetPalette(
  theme: ResolvedTheme,
  backgroundColor: string,
): SheetPalette {
  const darkBg = isDarkColor(backgroundColor);
  if (darkBg) {
    return {
      ink: "#f8fafc",
      muted: "#cbd5e1",
      border: "rgba(255, 255, 255, 0.22)",
      surfaceTint: "rgba(255, 255, 255, 0.07)",
      rowStripe: "rgba(255, 255, 255, 0.04)",
      accentText: isDarkColor(theme.accent) ? "#f8fafc" : theme.accent,
    };
  }

  return {
    ink: "#111827",
    muted: "#4b5563",
    border: "#d1d5db",
    surfaceTint: theme.accentSoft,
    rowStripe: "rgba(15, 23, 42, 0.025)",
    accentText: theme.accent,
  };
}

export function getShopNameClass(
  variant: LayoutVariant,
  size: ShopNameSize,
): string {
  if (size === "sm") return "text-lg font-bold";
  if (size === "md") return "text-2xl font-bold";
  if (size === "lg") return "text-3xl font-extrabold tracking-tight";

  switch (variant) {
    case "compact":
      return "text-lg font-bold";
    case "modern":
      return "text-3xl font-extrabold tracking-tight";
    case "classic":
      return "text-2xl font-bold";
  }
}
