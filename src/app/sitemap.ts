import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { site, projectTypes, projects } = await getContent();
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    ...projectTypes.map((p) => ({
      url: `${site.url}/services/${p.id}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    // Example entries are left out until they describe real projects.
    ...projects
      .filter((p) => !p.example)
      .map((p) => ({ url: `${site.url}/work/${p.slug}`, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
