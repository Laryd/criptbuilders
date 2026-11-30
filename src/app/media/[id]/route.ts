import { getMedia } from "@/lib/media";

// Serves images uploaded in the admin from R2. Addresses never change, so
// they are cached for a year.
export async function GET(_request: Request, { params }: RouteContext<"/media/[id]">) {
  const { id } = await params;
  let media;
  try {
    media = await getMedia(id);
  } catch (err) {
    console.error("Couldn't load image from R2", err);
    return new Response("Unavailable", { status: 503 });
  }
  if (!media) return new Response("Not found", { status: 404 });
  return new Response(media.body as BodyInit, {
    headers: {
      "Content-Type": media.contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
