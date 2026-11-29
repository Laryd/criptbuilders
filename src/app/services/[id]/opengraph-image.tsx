import { formatKes, getProjectType, projectTypes } from "@/content/site";
import { renderOg, ogSize } from "@/lib/og";

export const alt = "CriptBuilders service";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projectTypes.map((p) => ({ id: p.id }));
}

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = getProjectType(id) ?? projectTypes[0];
  return renderOg({
    title: p.page.headline,
    sub: `${p.label} · ready in ${p.timeline}`,
    mosaicId: p.id,
    tag: `From ${formatKes(p.fromPrice)}`,
  });
}
