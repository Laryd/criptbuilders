import { getAssetBytes, isBrandAsset } from "@/lib/brand";

// Serves the logo and favicon: uploaded versions from MongoDB, otherwise the
// built-in files. Versioned URLs (?v=) are cached for a year.
export async function GET(request: Request, { params }: RouteContext<"/brand/[name]">) {
  const { name } = await params;
  if (!isBrandAsset(name)) return new Response("Not found", { status: 404 });

  const { body, contentType } = await getAssetBytes(name);
  const versioned = new URL(request.url).searchParams.has("v");
  return new Response(body as BodyInit, {
    headers: {
      "Content-Type": contentType,
      "Cache-Control": versioned ? "public, max-age=31536000, immutable" : "public, max-age=300",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
