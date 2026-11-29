import Link from "next/link";
import { Mosaic } from "@/components/Mosaic";
import { projectTypes } from "@/content/site";
import { btnPrimary, container, pageHeading } from "@/lib/ui";

export default function NotFound() {
  return (
    <section className={`${container} grid items-center gap-12 py-20 lg:grid-cols-12 lg:py-28`}>
      <div className="lg:col-span-7">
        <h1 className={pageHeading}>This page came off the string</h1>
        <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted">
          The link may be old or mistyped. Here is where you can go instead.
        </p>
        <Link href="/" className={`${btnPrimary} mt-10`}>
          Back to the home page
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
  );
}
