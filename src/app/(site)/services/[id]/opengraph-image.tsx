import { formatKes } from "@/content/site";
import { findProjectType, getContent } from "@/lib/content";
import { renderOg, ogSize } from "@/lib/og";

export const alt = "Service";
export const size = ogSize;
export const contentType = "image/png";

export async function generateStaticParams() {
  const { projectTypes } = await getContent();
  return projectTypes.map((p) => ({ id: p.id }));
}

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const content = await getContent();
  const p = findProjectType(content, id) ?? content.projectTypes[0];
  return renderOg({
    title: p.page.headline,
    sub: `${p.label} · ready in ${p.timeline}`,
    mosaicId: p.id,
    tag: `From ${formatKes(p.fromPrice)}`,
  });
}
