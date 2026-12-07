const ALLOWED_TYPES: string[] = ["image/png", "image/jpeg", "image/webp"];
const MAX_FILE_BYTES = 2 * 1024 * 1024; // 2 MB
const MAX_SIDE = 320; // longest side in pixels after shrinking

// Either a data URL, or an error message to show the user
export type LogoResult =
  | { ok: true; dataUrl: string }
  | { ok: false; error: string };

export async function fileToLogo(file: File): Promise<LogoResult> {
  if (!ALLOWED_TYPES.includes(file.type)) {
    return { ok: false, error: "Please choose a PNG, JPEG or WebP image." };
  }
  if (file.size > MAX_FILE_BYTES) {
    return { ok: false, error: "Image is too large. Maximum size is 2 MB." };
  }

  try {
    const bitmap = await createImageBitmap(file);

    // Shrink if bigger than MAX_SIDE, never enlarge. Aspect ratio is kept.
    const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
    const width = Math.round(bitmap.width * scale);
    const height = Math.round(bitmap.height * scale);

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    const context = canvas.getContext("2d");
    if (context === null) {
      bitmap.close();
      return { ok: false, error: "Your browser could not process this image." };
    }

    context.drawImage(bitmap, 0, 0, width, height);
    bitmap.close();

    // WebP is small and keeps transparency
    return { ok: true, dataUrl: canvas.toDataURL("image/webp", 0.85) };
  } catch {
    // For example a PDF renamed to .png
    return { ok: false, error: "This file could not be read as an image." };
  }
}