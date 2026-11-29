import { formatKes } from "@/content/site";
import { getContent } from "@/lib/content";
import { renderOg, ogSize } from "@/lib/og";

export const alt = "Websites, systems and apps";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  const { home, site, projectTypes } = await getContent();
  const website = projectTypes.find((p) => p.id === "business-website") ?? projectTypes[0];
  return renderOg({
    title: home.hero.headline,
    sub: site.description,
    mosaicId: "business-website",
    tag: website ? `${website.label} from ${formatKes(website.fromPrice)}` : undefined,
  });
}
