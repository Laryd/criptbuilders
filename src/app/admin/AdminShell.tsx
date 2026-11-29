import Link from "next/link";
import type { ReactNode } from "react";
import { ExternalLink, LogOut } from "lucide-react";
import { defaults, sectionInfo, type SectionKey } from "@/content/site";
import { requireAdmin } from "@/lib/auth";
import { hasDatabase, sectionsCollection } from "@/lib/mongodb";
import { Logo } from "@/components/Logo";
import { getBrand } from "@/lib/brand";
import { logout } from "./actions";

export async function savedSections(): Promise<{ ok: boolean; saved: Map<string, Date> }> {
  if (!hasDatabase()) return { ok: false, saved: new Map() };
  try {
    const docs = await (await sectionsCollection()).find({}, { projection: { updatedAt: 1 } }).toArray();
    return { ok: true, saved: new Map(docs.map((d) => [d._id, d.updatedAt])) };
  } catch (err) {
    console.error("Couldn't reach MongoDB", err);
    return { ok: false, saved: new Map() };
  }
}

// Signed-in frame: section list on the left, the page on the right.
export async function AdminShell({ active, children }: { active?: SectionKey | "brand"; children: ReactNode }) {
  await requireAdmin();
  const keys = Object.keys(defaults) as SectionKey[];
  const brand = await getBrand();

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:px-8">
      <aside className="min-w-0 lg:sticky lg:top-8 lg:self-start">
        <Link href="/admin" className="block">
          <Logo image={brand.logo} className="h-8 w-auto" />
          <span className="mt-2 block text-sm font-semibold text-muted">Site admin</span>
        </Link>
        <nav aria-label="Sections" className="mt-6">
          <ul className="-mx-4 flex gap-1 overflow-x-auto px-4 pb-1 lg:mx-0 lg:grid lg:gap-0.5 lg:overflow-visible lg:px-0">
            {keys.map((key) => (
              <li key={key}>
                <Link
                  href={`/admin/${key}`}
                  aria-current={key === active ? "page" : undefined}
                  className={`block rounded-xl px-3 py-2 font-medium whitespace-nowrap transition-colors ${
                    key === active ? "bg-ink text-white" : "hover:bg-white"
                  }`}
                >
                  {sectionInfo[key].title}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/admin/brand"
                aria-current={active === "brand" ? "page" : undefined}
                className={`block rounded-xl px-3 py-2 font-medium whitespace-nowrap transition-colors ${
                  active === "brand" ? "bg-ink text-white" : "hover:bg-white"
                }`}
              >
                Logo and favicon
              </Link>
            </li>
          </ul>
        </nav>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-ink/10 pt-4 text-sm lg:mt-6 lg:grid lg:pt-6">
          <Link href="/" target="_blank" className="inline-flex items-center gap-2 font-semibold hover:underline">
            <ExternalLink aria-hidden className="size-4" /> View site
          </Link>
          <form action={logout}>
            <button type="submit" className="inline-flex items-center gap-2 font-semibold hover:underline">
              <LogOut aria-hidden className="size-4" /> Sign out
            </button>
          </form>
        </div>
      </aside>
      <main className="min-w-0">{children}</main>
    </div>
  );
}
