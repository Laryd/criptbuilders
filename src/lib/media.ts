import "server-only";
import { Binary, ObjectId } from "mongodb";
import { getDb, hasDatabase } from "./mongodb";

// Images uploaded in the admin for portfolio items and case studies. Each
// upload gets a new id, so its address never changes and can be cached.
export const MEDIA_MAX_BYTES = 900 * 1024;

type MediaDoc = {
  _id: ObjectId;
  data: Binary;
  contentType: string;
  width: number;
  height: number;
  createdAt: Date;
};

export async function mediaCollection() {
  return (await getDb()).collection<MediaDoc>("media");
}

// Checks the file's first bytes so a renamed file can't pass as an image.
export function sniffMediaType(b: Uint8Array) {
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return "image/png";
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  const ascii = (from: number, to: number) => String.fromCharCode(...b.slice(from, to));
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return "image/webp";
  return null;
}

export async function getMedia(id: string): Promise<{ body: Uint8Array; contentType: string } | null> {
  if (!hasDatabase() || !/^[0-9a-f]{24}$/.test(id)) return null;
  const doc = await (await mediaCollection()).findOne({ _id: new ObjectId(id) });
  return doc ? { body: new Uint8Array(doc.data.buffer), contentType: doc.contentType } : null;
}
