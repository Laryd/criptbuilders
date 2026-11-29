import Link from "next/link";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth";
import { defaults, sectionInfo, type SectionKey } from "@/content/site";
import { hasDatabase } from "@/lib/mongodb";
import { AdminShell, savedSections } from "./AdminShell";

export default function AdminHome() {
  return (
    <Suspense fallback={<p className="p-8 text-muted">Loading…</p>}>
      <Dashboard />
    </Suspense>
  );
}

async function Dashboard() {
  await requireAdmin();
  const { ok, saved } = await savedSections();
  const keys = Object.keys(defaults) as SectionKey[];

  return (
    <AdminShell>
      <h1 className="headline text-4xl">Edit the website</h1>
      <p className="mt-2 max-w-[40rem] text-lg text-muted">
        Pick a section to change its text, prices, services or projects. Saved changes go live straight away.
      </p>

      {!ok && (
        <div role="status" className="mt-6 rounded-[18px] border-2 border-bead-orange bg-white px-5 py-4">
          {hasDatabase()
            ? "MongoDB can't be reached right now. Check MONGODB_URI and the database's network access."
            : "MONGODB_URI isn't set. The site shows its built-in content and changes can't be saved."}
        </div>
      )}

      <ul className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <li>
          <Link href="/admin/brand" className="block h-full rounded-[20px] bg-white p-5 transition-shadow hover:shadow-md">
            <span className="text-lg font-bold">Logo and favicon</span>
            <span className="mt-1.5 block text-[0.95rem] text-muted">Upload the logo, the logo for dark backgrounds, and the browser icon.</span>
          </Link>
        </li>
        {keys.map((key) => {
          const updated = saved.get(key);
          return (
            <li key={key}>
              <Link href={`/admin/${key}`} className="block h-full rounded-[20px] bg-white p-5 transition-shadow hover:shadow-md">
                <span className="flex items-center justify-between gap-3">
                  <span className="text-lg font-bold">{sectionInfo[key].title}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      updated ? "bg-bead-green/15 text-[#0f7a4b]" : "bg-mist text-muted"
                    }`}
                  >
                    {updated ? "Edited" : "Default"}
                  </span>
                </span>
                <span className="mt-1.5 block text-[0.95rem] text-muted">{sectionInfo[key].hint}</span>
                {updated && (
                  <span className="mt-3 block text-xs text-muted">
                    Saved {updated.toLocaleString("en-KE", { dateStyle: "medium", timeStyle: "short" })}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </AdminShell>
  );
}
