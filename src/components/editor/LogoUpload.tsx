import { useState } from "react";
import type { ChangeEvent, ReactElement } from "react";
import { fileToLogo } from "../../helpers/image";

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
      <span className="text-label font-medium text-muted">Logo</span>

      <div className="flex items-center gap-2">
        {logo && (
          <img
            src={logo}
            alt="Logo preview"
            className="h-10 max-w-20 object-contain"
          />
        )}

        <label className="cursor-pointer rounded-field border border-line bg-surface px-2 py-1 text-sm text-ink hover:bg-page">
          {logo ? "Change" : "Upload logo"}
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="hidden"
            onChange={(e) => void handleFile(e)}
          />
        </label>

        {logo && (
          <button
            type="button"
            className="text-sm text-danger"
            onClick={() => {
              setError(null);
              onChange(null);
            }}
          >
            Remove
          </button>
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
