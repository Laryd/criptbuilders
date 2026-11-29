import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { defaults, type Content, type SectionKey } from "@/content/site";
import { conform } from "./conform";
import { hasDatabase, sectionsCollection } from "./mongodb";

export const CONTENT_TAG = "content";

// The whole site's content: saved sections from MongoDB, defaults for the
// rest. Cached until an admin save calls updateTag(CONTENT_TAG).
export async function getContent(): Promise<Content> {
  "use cache";
  cacheTag(CONTENT_TAG);

  const content: Record<string, unknown> = { ...defaults };
  let failed = false;

  if (hasDatabase()) {
    try {
      const docs = await (await sectionsCollection()).find({}).toArray();
      for (const doc of docs) {
        if (!(doc._id in defaults)) continue;
        const key = doc._id as SectionKey;
        try {
          content[key] = conform(doc.data, defaults[key], key);
        } catch (err) {
          console.error(`Saved section "${key}" doesn't match its shape; using the default.`, err);
        }
      }
    } catch (err) {
      failed = true;
      console.error("Couldn't load content from MongoDB; using defaults.", err);
    }
  }

  // Retry soon if the database was unreachable, otherwise keep until edited.
  if (failed) cacheLife("minutes");
  else cacheLife("max");
  return content as Content;
}

export function findProjectType(content: Content, id: string) {
  return content.projectTypes.find((p) => p.id === id);
}

export function findProject(content: Content, slug: string) {
  return content.projects.find((p) => p.slug === slug);
}
