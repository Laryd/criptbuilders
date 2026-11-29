import "server-only";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { Binary } from "mongodb";
import { cacheLife, cacheTag } from "next/cache";
import { getDb, hasDatabase } from "./mongodb";

export const BRAND_TAG = "brand";

export const brandAssets = {
  logo: { title: "Logo", hint: "Shown in the header and admin, on white.", file: "logo.png", width: 690, height: 159 },
  logoLight: {
    title: "Logo for dark backgrounds",
    hint: "Shown in the footer and share images. Use light text.",
    file: "logo-light.png",
    width: 690,
    height: 159,
  },
  favicon: {
    title: "Favicon",
    hint: "The browser tab and phone home-screen icon. A square image works best.",
    file: "mark.png",
    width: 186,
    height: 145,
  },
} as const;

export type BrandAssetName = keyof typeof brandAssets;
export type BrandImage = { src: string; width: number; height: number; custom: boolean };
export type Brand = Record<BrandAssetName, BrandImage>;

export const MAX_BYTES = 900 * 1024;

type AssetDoc = {
  _id: BrandAssetName;
  data: Binary;
  contentType: string;
  width: number;
  height: number;
  updatedAt: Date;
};

export async function assetsCollection() {
  return (await getDb()).collection<AssetDoc>("assets");
}

export function isBrandAsset(name: string): name is BrandAssetName {
  return Object.hasOwn(brandAssets, name);
}

// URLs and sizes of the current logo and favicon. The ?v= changes on every
// upload so browsers and CDNs fetch the new image.
export async function getBrand(): Promise<Brand> {
  "use cache";
  cacheTag(BRAND_TAG);

  const brand = Object.fromEntries(
    (Object.keys(brandAssets) as BrandAssetName[]).map((name) => {
      const a = brandAssets[name];
      return [name, { src: `/brand/${name}`, width: a.width, height: a.height, custom: false }];
    }),
  ) as Brand;

  let failed = false;
  if (hasDatabase()) {
    try {
      const docs = await (await assetsCollection())
        .find({}, { projection: { width: 1, height: 1, updatedAt: 1 } })
        .toArray();
      for (const d of docs) {
        if (!isBrandAsset(d._id)) continue;
        brand[d._id] = {
          src: `/brand/${d._id}?v=${d.updatedAt.getTime()}`,
          width: d.width,
          height: d.height,
          custom: true,
        };
      }
    } catch (err) {
      failed = true;
      console.error("Couldn't load brand images from MongoDB; using defaults.", err);
    }
  }
  if (failed) cacheLife("minutes");
  else cacheLife("max");
  return brand;
}

// The image bytes: an uploaded one from MongoDB, or the built-in file.
export async function getAssetBytes(name: BrandAssetName): Promise<{ body: Uint8Array; contentType: string }> {
  if (hasDatabase()) {
    try {
      const doc = await (await assetsCollection()).findOne({ _id: name });
      if (doc) return { body: new Uint8Array(doc.data.buffer), contentType: doc.contentType };
    } catch (err) {
      console.error(`Couldn't load ${name} from MongoDB; using the default.`, err);
    }
  }
  const body = await readFile(join(process.cwd(), "src/assets/brand", brandAssets[name].file));
  return { body: new Uint8Array(body), contentType: "image/png" };
}

// Checks the file's first bytes so a renamed file can't pass as an image.
// PNG and JPEG only: share images can't embed other formats.
export function sniffImageType(bytes: Uint8Array) {
  const b = bytes;
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return "image/png";
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  return null;
}
