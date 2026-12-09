import { useState, type ChangeEvent, type ReactElement } from "react";
import { fileToLogo } from "../../helpers/image";
import { ConfirmButton } from "./ConfirmButton";

interface LogoUploadProps {
  logo: string | null;
  onChange: (logo: string | null) => void;
}

export function LogoUpload({ logo, onChange }: LogoUploadProps): ReactElement {
  const [error, setError] = useState<string | null>(null);

  async function handleFile(e: ChangeEvent<HTMLInputElement>): Promise<void> {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;

    // Reset so choosing the same file again still triggers onChange
    input.value = "";

    const result = await fileToLogo(file);
    if (result.ok) {
      setError(null);
      onChange(result.dataUrl);
    } else {
      setError(result.error);
    }
  }

  return (
    <div className="space-y-1">
      <span className="text-label font-medium text-muted">Shop logo</span>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {logo && (
            <img
              src={logo}
              alt="Logo preview"
              className="h-9 max-w-20 rounded border border-line bg-page object-contain p-0.5"
            />
          )}

          <label className="cursor-pointer rounded-field border border-line bg-surface px-2.5 py-1 text-xs font-medium text-ink hover:bg-page">
            {logo ? "Change logo" : "Upload logo"}
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={(e) => void handleFile(e)}
            />
          </label>
        </div>

        {logo && (
          <ConfirmButton
            label="Remove"
            confirmLabel="Remove logo?"
            ariaLabel="Remove shop logo"
            onConfirm={() => {
              setError(null);
              onChange(null);
            }}
          />
        )}
      </div>

      {error && (
        <p role="alert" className="text-label text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
