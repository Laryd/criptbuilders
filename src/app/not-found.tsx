import Link from "next/link";
import { Mosaic } from "@/components/Mosaic";
import { SiteChrome } from "@/components/SiteChrome";
import { getContent } from "@/lib/content";
import { btnPrimary, container, pageHeading } from "@/lib/ui";

export default async function NotFound() {
  const { notFound: copy, projectTypes } = await getContent();
  return (
    <SiteChrome>
      <section className={`${container} grid items-center gap-12 py-20 lg:grid-cols-12 lg:py-28`}>
        <div className="lg:col-span-7">
          <h1 className={pageHeading}>{copy.headline}</h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted">{copy.intro}</p>
          <Link href="/" className={`${btnPrimary} mt-10`}>
            {copy.cta}
          </Link>
          <ul className="mt-10 flex flex-wrap gap-2">
            {projectTypes.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/services/${p.id}`}
                  className="inline-block rounded-full border-2 border-ink/15 px-4 py-2 font-semibold transition-colors duration-150 hover:border-ink"
                >
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[28px] bg-ink p-10 lg:col-span-5">
          <Mosaic id="lost" label="scattered beads" className="mx-auto max-w-[18rem]" />
        </div>
      </section>
    </SiteChrome>
  );
}
