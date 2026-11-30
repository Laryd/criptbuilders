import "server-only";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { Binary } from "mongodb";
import { cacheLife, cacheTag } from "next/cache";
import { getDb, hasDatabase } from "./mongodb";
import { getObject, hasR2 } from "./r2";
import logoLightImage from "@/assets/brand/logo-light.png";
import logoImage from "@/assets/brand/logo.png";
import markImage from "@/assets/brand/mark.png";

export const BRAND_TAG = "brand";

// Built-in images, sized for display (about 3x their on-screen height).
// Imported so they're served as static, fingerprinted files from the CDN
// with no server work. Uploads in the admin replace them.
export const brandAssets = {
  logo: { title: "Logo", hint: "Shown in the header and admin, on white.", file: "logo.png", image: logoImage },
  logoLight: {
    title: "Logo for dark backgrounds",
    hint: "Shown in the footer and share images. Use light text.",
    file: "logo-light.png",
    image: logoLightImage,
  },
  favicon: {
    title: "Favicon",
    hint: "The browser tab and phone home-screen icon. A square image works best.",
    file: "mark.png",
    image: markImage,
  },
} as const;

export type BrandAssetName = keyof typeof brandAssets;
export type BrandImage = { src: string; width: number; height: number; custom: boolean };
export type Brand = Record<BrandAssetName, BrandImage>;

export const MAX_BYTES = 900 * 1024;

// The image itself is in R2 under `key`; MongoDB keeps which file is current
// and its size. Older uploads kept the bytes in `data`.
type AssetDoc = {
  _id: BrandAssetName;
  key?: string;
  data?: Binary;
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
      return [name, { src: a.image.src, width: a.image.width, height: a.image.height, custom: false }];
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
      if (doc?.key && hasR2()) {
        const obj = await getObject(doc.key);
        if (obj) return { body: obj.body, contentType: doc.contentType };
      } else if (doc?.data) {
        return { body: new Uint8Array(doc.data.buffer), contentType: doc.contentType };
      }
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
