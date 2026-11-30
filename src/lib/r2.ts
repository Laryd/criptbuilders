import "server-only";
import { AwsClient } from "aws4fetch";

// Cloudflare R2 (S3-compatible) holds every uploaded image: the logo,
// favicon, portfolio screenshots and case study images. The bucket can stay
// private; images are served through this site's /brand and /media routes.

function settings() {
  const { R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY } = process.env;
  const R2_BUCKET = process.env.R2_BUCKET_NAME || process.env.R2_BUCKET;
  if (!R2_ACCOUNT_ID || !R2_ACCESS_KEY_ID || !R2_SECRET_ACCESS_KEY || !R2_BUCKET) return null;
  return { account: R2_ACCOUNT_ID, accessKeyId: R2_ACCESS_KEY_ID, secretAccessKey: R2_SECRET_ACCESS_KEY, bucket: R2_BUCKET };
}

export function hasR2() {
  return settings() !== null;
}

let client: { aws: AwsClient; base: string } | null = null;

function r2() {
  const s = settings();
  if (!s) throw new Error("R2 isn't configured");
  client ??= {
    aws: new AwsClient({ accessKeyId: s.accessKeyId, secretAccessKey: s.secretAccessKey, service: "s3", region: "auto" }),
    base: `https://${s.account}.r2.cloudflarestorage.com/${s.bucket}`,
  };
  return client;
}

function objectUrl(key: string) {
  return `${r2().base}/${key.split("/").map(encodeURIComponent).join("/")}`;
}

export async function putObject(key: string, body: Uint8Array, contentType: string) {
  const res = await r2().aws.fetch(objectUrl(key), {
    method: "PUT",
    body: body as BodyInit,
    headers: { "Content-Type": contentType, "Cache-Control": "public, max-age=31536000, immutable" },
  });
  if (!res.ok) throw new Error(`R2 upload failed: ${res.status} ${await res.text()}`);
}

export async function getObject(key: string): Promise<{ body: Uint8Array; contentType: string } | null> {
  const res = await r2().aws.fetch(objectUrl(key));
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`R2 read failed: ${res.status}`);
  return {
    body: new Uint8Array(await res.arrayBuffer()),
    contentType: res.headers.get("content-type") ?? "application/octet-stream",
  };
}

export async function deleteObject(key: string) {
  const res = await r2().aws.fetch(objectUrl(key), { method: "DELETE" });
  if (!res.ok && res.status !== 404) throw new Error(`R2 delete failed: ${res.status}`);
}

export function extensionFor(contentType: string) {
  return contentType === "image/png" ? "png" : contentType === "image/webp" ? "webp" : "jpg";
}
