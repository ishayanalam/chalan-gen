import type { ReactElement } from "react";
import type { Organization } from "../../model/types";
import type { LayoutVariant, ResolvedTheme } from "../../model/previewOptions";
import type { SheetPalette } from "./styles/previewStyles";

interface PreviewHeaderProps {
  organization: Readonly<Organization>;
  variant: LayoutVariant;
  shopNameClass: string;
  theme: ResolvedTheme;
  palette: SheetPalette;
  invoiceNumberDisplay: string;
  issueDateDisplay: string;
}

function LogoMark({
  logo,
  name,
  sizeClass,
  borderColor,
}: {
  logo: string | null;
  name: string;
  sizeClass: string;
  borderColor: string;
}): ReactElement {
  return (
    <div className={`flex shrink-0 items-center ${sizeClass}`}>
      {logo ? (
        <img
          src={logo}
          alt={`${name} logo`}
          className="max-h-full max-w-full object-contain"
        />
      ) : (
        <div
          className="flex h-full w-full items-center justify-center rounded border px-1 text-center text-xs"
          style={{ borderColor }}
        >
          {name || "Logo"}
        </div>
      )}
    </div>
  );
}

export default function PreviewHeader({
  organization,
  variant,
  shopNameClass,
  theme,
  palette,
  invoiceNumberDisplay,
  issueDateDisplay,
}: PreviewHeaderProps): ReactElement {
  if (variant === "compact") {
    return (
      <header
        className="flex items-start justify-between gap-4 border-b pb-3"
        style={{ borderColor: palette.border }}
      >
        <div className="flex items-start gap-3">
          <LogoMark
            logo={organization.logo}
            name={organization.name}
            sizeClass="h-12 w-14"
            borderColor={palette.border}
          />
          <div>
            <h1 className={shopNameClass} style={{ color: palette.accentText }}>
              {organization.name}
            </h1>
            <p
              className="whitespace-pre-line text-[11px] leading-snug"
              style={{ color: palette.muted }}
            >
              {organization.details}
            </p>
          </div>
        </div>

        <div className="shrink-0 text-right text-[11px] leading-relaxed">
          <div
            className="font-semibold uppercase tracking-wider"
            style={{ color: palette.accentText }}
          >
            Invoice
          </div>
          <div>
            <span style={{ color: palette.muted }}>No:</span>{" "}
            <span className="font-medium">{invoiceNumberDisplay}</span>
          </div>
          <div>
            <span style={{ color: palette.muted }}>Date:</span>{" "}
            <span className="font-medium">{issueDateDisplay}</span>
          </div>
        </div>
      </header>
    );
  }

  if (variant === "modern") {
    return (
      <header className="flex items-start justify-between gap-6">
        <div className="flex-1">
          <h1 className={shopNameClass} style={{ color: palette.accentText }}>
            {organization.name}
          </h1>
          <p
            className="mt-1.5 whitespace-pre-line text-xs leading-relaxed"
            style={{ color: palette.muted }}
          >
            {organization.details}
          </p>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-2">
          {organization.logo && (
            <img
              src={organization.logo}
              alt={`${organization.name} logo`}
              className="max-h-16 max-w-28 object-contain"
            />
          )}
          <span
            className="rounded px-2.5 py-0.5 text-xs font-bold uppercase tracking-widest"
            style={{
              backgroundColor: theme.accent,
              color: theme.accentContrast,
            }}
          >
            Invoice
          </span>
        </div>
      </header>
    );
  }

  return (
    <header
      className="flex items-start gap-6 border-b-2 pb-4"
      style={{ borderColor: theme.accent }}
    >
      <LogoMark
        logo={organization.logo}
        name={organization.name}
        sizeClass="h-20 w-24"
        borderColor={palette.border}
      />

      <div className="flex-1 text-center">
        <h1 className={shopNameClass} style={{ color: palette.accentText }}>
          {organization.name}
        </h1>
        <p
          className="mt-0.5 whitespace-pre-line text-xs"
          style={{ color: palette.muted }}
        >
          {organization.details}
        </p>
      </div>

      {/* Same width as the logo box so the shop name stays centered */}
      <div className="h-20 w-24 shrink-0" />
    </header>
  );
}
