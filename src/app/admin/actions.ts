"use server";

import { ObjectId } from "mongodb";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { defaults, type SectionKey } from "@/content/site";
import { assetsCollection, BRAND_TAG, isBrandAsset, MAX_BYTES, sniffImageType } from "@/lib/brand";
import { adminConfigured, checkCredentials, endSession, requireAdmin, startSession } from "@/lib/auth";
import { conform, ConformError } from "@/lib/conform";
import { CONTENT_TAG } from "@/lib/content";
import { MEDIA_MAX_BYTES, mediaKey, sniffMediaType } from "@/lib/media";
import { deleteObject, extensionFor, hasR2, putObject } from "@/lib/r2";
import { hasDatabase, sectionsCollection } from "@/lib/mongodb";
import { validateSection } from "@/lib/validate";

const NO_IMAGE_STORAGE = "Image storage isn't set up. Set the R2_* variables (and MONGODB_URI for the logo).";

export type SaveResult = { ok: true; savedAt: string } | { ok: false; error: string };

function isSectionKey(key: string): key is SectionKey {
  return Object.hasOwn(defaults, key);
}

export async function login(_prev: string | null, formData: FormData): Promise<string | null> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  if (!adminConfigured()) return "Set MONGODB_URI and ADMIN_SESSION_SECRET (16+ characters) to enable the admin.";
  let user;
  try {
    user = await checkCredentials(email, password);
  } catch (err) {
    console.error("Login lookup failed", err);
    return "Couldn't reach the database. Try again.";
  }
  if (!user) {
    // Slow down guessing.
    await new Promise((r) => setTimeout(r, 800));
    return "That email and password don't match an admin account.";
  }
  await startSession(user);
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

export async function saveSection(key: string, json: string): Promise<SaveResult> {
  await requireAdmin();
  if (!isSectionKey(key)) return { ok: false, error: "Unknown section." };
  if (!hasDatabase()) return { ok: false, error: "MONGODB_URI isn't set, so changes can't be saved." };

  let data;
  try {
    data = conform(JSON.parse(json), defaults[key], key);
  } catch (err) {
    return { ok: false, error: err instanceof ConformError ? err.message : "The changes couldn't be read." };
  }

  const problem = validateSection(key, data);
  if (problem) return { ok: false, error: problem };

  try {
    const savedAt = new Date();
    await (await sectionsCollection()).updateOne({ _id: key }, { $set: { data, updatedAt: savedAt } }, { upsert: true });
    updateTag(CONTENT_TAG);
    return { ok: true, savedAt: savedAt.toISOString() };
  } catch (err) {
    console.error("Saving section failed", err);
    return { ok: false, error: "The database didn't accept the change. Try again." };
  }
}

export async function resetSection(key: string): Promise<SaveResult> {
  await requireAdmin();
  if (!isSectionKey(key)) return { ok: false, error: "Unknown section." };
  if (!hasDatabase()) return { ok: false, error: "MONGODB_URI isn't set." };
  try {
    await (await sectionsCollection()).deleteOne({ _id: key });
    updateTag(CONTENT_TAG);
    return { ok: true, savedAt: new Date().toISOString() };
  } catch (err) {
    console.error("Resetting section failed", err);
    return { ok: false, error: "The database didn't accept the change. Try again." };
  }
}

export async function uploadBrandAsset(name: string, formData: FormData): Promise<SaveResult> {
  await requireAdmin();
  if (!isBrandAsset(name)) return { ok: false, error: "Unknown image." };
  if (!hasDatabase() || !hasR2()) return { ok: false, error: NO_IMAGE_STORAGE };

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) return { ok: false, error: "Choose an image first." };
  if (file.size > MAX_BYTES) return { ok: false, error: "That image is over 900 KB. Export a smaller PNG or JPEG." };

  const bytes = new Uint8Array(await file.arrayBuffer());
  const contentType = sniffImageType(bytes);
  if (!contentType) return { ok: false, error: "Upload a PNG or JPEG image." };

  const width = Math.round(Number(formData.get("width")));
  const height = Math.round(Number(formData.get("height")));
  if (!(width > 0 && width <= 6000 && height > 0 && height <= 6000))
    return { ok: false, error: "Couldn't read the image size. Try another file." };

  try {
    const savedAt = new Date();
    const key = `brand/${name}-${savedAt.getTime()}.${extensionFor(contentType)}`;
    await putObject(key, bytes, contentType);
    const assets = await assetsCollection();
    const previous = await assets.findOne({ _id: name }, { projection: { key: 1 } });
    await assets.updateOne(
      { _id: name },
      { $set: { key, contentType, width, height, updatedAt: savedAt }, $unset: { data: "" } },
      { upsert: true },
    );
    updateTag(BRAND_TAG);
    if (previous?.key) await deleteObject(previous.key).catch((err) => console.error("Removing old image failed", err));
    return { ok: true, savedAt: savedAt.toISOString() };
  } catch (err) {
    console.error("Saving image failed", err);
    return { ok: false, error: "The image couldn't be saved. Try again." };
  }
}

export type MediaResult = { ok: true; url: string; width: number; height: number } | { ok: false; error: string };

// Images for portfolio items and case studies. Returns the new image address.
export async function uploadMedia(formData: FormData): Promise<MediaResult> {
  await requireAdmin();
  if (!hasR2()) return { ok: false, error: NO_IMAGE_STORAGE };

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) return { ok: false, error: "Choose an image first." };
  if (file.size > MEDIA_MAX_BYTES) return { ok: false, error: "That image is too large. Try a smaller one." };

  const bytes = new Uint8Array(await file.arrayBuffer());
  const contentType = sniffMediaType(bytes);
  if (!contentType) return { ok: false, error: "Upload a PNG, JPEG or WebP image." };

  const width = Math.round(Number(formData.get("width")));
  const height = Math.round(Number(formData.get("height")));
  if (!(width > 0 && width <= 6000 && height > 0 && height <= 6000))
    return { ok: false, error: "Couldn't read the image size. Try another file." };

  try {
    const fileName = `${new ObjectId().toHexString()}.${extensionFor(contentType)}`;
    await putObject(mediaKey(fileName), bytes, contentType);
    return { ok: true, url: `/media/${fileName}`, width, height };
  } catch (err) {
    console.error("Saving image failed", err);
    return { ok: false, error: "Image storage didn't accept the image. Try again." };
  }
}

export async function resetBrandAsset(name: string): Promise<SaveResult> {
  await requireAdmin();
  if (!isBrandAsset(name)) return { ok: false, error: "Unknown image." };
  if (!hasDatabase()) return { ok: false, error: "MONGODB_URI isn't set." };
  try {
    const previous = await (await assetsCollection()).findOneAndDelete({ _id: name });
    updateTag(BRAND_TAG);
    if (previous?.key && hasR2())
      await deleteObject(previous.key).catch((err) => console.error("Removing old image failed", err));
    return { ok: true, savedAt: new Date().toISOString() };
  } catch (err) {
    console.error("Resetting image failed", err);
    return { ok: false, error: "The database didn't accept the change. Try again." };
  }
}
