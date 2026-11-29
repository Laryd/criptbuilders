import { notFound } from "next/navigation";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth";
import { defaults, sectionInfo, type SectionKey } from "@/content/site";
import { conform } from "@/lib/conform";
import { hasDatabase, sectionsCollection } from "@/lib/mongodb";
import { AdminShell } from "../AdminShell";
import { SectionEditor } from "./SectionEditor";

export default function SectionPage({ params }: PageProps<"/admin/[section]">) {
  return (
    <Suspense fallback={<p className="p-8 text-muted">Loading…</p>}>
      <Section params={params} />
    </Suspense>
  );
}

async function Section({ params }: { params: PageProps<"/admin/[section]">["params"] }) {
  await requireAdmin();
  const { section } = await params;
  if (!Object.hasOwn(defaults, section)) notFound();
  const key = section as SectionKey;

  // Read straight from the database so the editor never shows a stale copy.
  let value: unknown = defaults[key];
  let saved = false;
  let loadError: string | null = null;
  if (hasDatabase()) {
    try {
      const doc = await (await sectionsCollection()).findOne({ _id: key });
      if (doc) {
        value = conform(doc.data, defaults[key], key);
        saved = true;
      }
    } catch (err) {
      console.error(err);
      loadError = "Couldn't load the saved version from MongoDB, so the built-in content is shown.";
    }
  }

  return (
    <AdminShell active={key}>
      <SectionEditor
        sectionKey={key}
        title={sectionInfo[key].title}
        hint={sectionInfo[key].hint}
        initial={value}
        defaults={defaults[key]}
        saved={saved}
        canSave={hasDatabase()}
        loadError={loadError}
      />
    </AdminShell>
  );
}
