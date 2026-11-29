import type { BrandImage } from "@/lib/brand";

// The logo as uploaded in the admin (or the built-in one). Plain <img> so a
// newly uploaded file shows without a rebuild; width and height attributes
// reserve its space.
export function Logo({
  image,
  name = "CriptBuilders",
  className = "h-9 w-auto",
  priority = false,
}: {
  image: BrandImage;
  name?: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- uploaded at runtime
    <img
      src={image.src}
      alt={name}
      width={image.width}
      height={image.height}
      className={className}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}
