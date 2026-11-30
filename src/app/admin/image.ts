// Browser-side helpers for admin image uploads.

export function imageSize(file: Blob) {
  return new Promise<{ width: number; height: number }>((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      resolve({ width: img.naturalWidth, height: img.naturalHeight });
      URL.revokeObjectURL(url);
    };
    img.onerror = () => {
      reject(new Error("unreadable"));
      URL.revokeObjectURL(url);
    };
    img.src = url;
  });
}

const KEEP_TYPES = ["image/png", "image/jpeg", "image/webp"];

// Returns the file as-is when it's already small enough, otherwise a resized
// JPEG under maxBytes. Throws when the browser can't read it or it can't be
// made small enough.
export async function prepareImage(file: File, maxBytes: number): Promise<{ blob: Blob; width: number; height: number }> {
  const size = await imageSize(file);
  if (KEEP_TYPES.includes(file.type) && file.size <= maxBytes && size.width <= 2400 && size.height <= 6000)
    return { blob: file, ...size };

  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 2000 / bitmap.width, 6000 / bitmap.height);
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("no-canvas");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  for (const quality of [0.86, 0.78, 0.7, 0.6, 0.5]) {
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", quality));
    if (blob && blob.size <= maxBytes) return { blob, width, height };
  }
  throw new Error("too-big");
}
