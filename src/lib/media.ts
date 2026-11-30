import "server-only";
import { getObject, hasR2 } from "./r2";

// Images uploaded in the admin for portfolio items and case studies, stored
// in R2 under media/. Each upload gets a new name, so its address never
// changes and can be cached for good.
export const MEDIA_MAX_BYTES = 900 * 1024;

const FILE_NAME = /^[0-9a-f]{24}\.(png|jpg|webp)$/;

// Checks the file's first bytes so a renamed file can't pass as an image.
export function sniffMediaType(b: Uint8Array) {
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return "image/png";
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  const ascii = (from: number, to: number) => String.fromCharCode(...b.slice(from, to));
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return "image/webp";
  return null;
}

export function mediaKey(file: string) {
  return `media/${file}`;
}

export async function getMedia(file: string) {
  if (!hasR2() || !FILE_NAME.test(file)) return null;
  return getObject(mediaKey(file));
}
