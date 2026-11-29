import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Info } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { Mosaic } from "@/components/Mosaic";
import { fill } from "@/content/site";
import { findProject, findProjectType, getContent } from "@/lib/content";
import { breadcrumbSchema } from "@/lib/schema";
import { container, pageHeading } from "@/lib/ui";

export async function generateStaticParams() {
  const { projects } = await getContent();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = findProject(await getContent(), slug);
  if (!p) return {};
  return {
    title: `${p.name}: ${p.kind} for ${p.client}`,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    // Example entries stay out of search results until they describe real work.
    robots: p.example ? { index: false, follow: true } : undefined,
  };
}

const chapters = [
  { key: "challenge", title: "challengeTitle", color: "#d7262e" },
  { key: "approach", title: "approachTitle", color: "#1f4fb8" },
  { key: "outcome", title: "outcomeTitle", color: "#14915a" },
] as const;

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const content = await getContent();
  const { site, projects, workPage: copy } = content;
  const p = findProject(content, slug);
  if (!p) notFound();

  const service = findProjectType(content, p.serviceId);
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const [cover, ...gallery] = p.images;

  return (
    <>
      <JsonLd
        data={breadcrumbSchema(site.url, [
          { name: "Home", path: "/" },
          { name: "Work", path: "/#work" },
          { name: p.name, path: `/work/${p.slug}` },
        ])}
      />

      <section className={`${container} pt-8 pb-16 lg:pt-12`}>
        <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/#work", label: "Work" }, { label: p.name }]} />

        {p.example && (
          <p className="mt-8 flex max-w-[48rem] gap-3 rounded-[20px] border-2 border-dashed border-ink/25 px-5 py-4 text-muted">
            <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-bead-blue" />
            {copy.exampleNotice}
          </p>
        )}

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-lg font-semibold text-bead-red">{p.kind}</p>
            <h1 className={`${pageHeading} mt-3`}>{p.name}</h1>
            <p className="mt-6 max-w-[40rem] text-lg leading-relaxed text-muted sm:text-xl">{p.summary}</p>
          </div>
          <dl className="grid content-start gap-5 self-end border-t-2 border-ink pt-5 grid-cols-2 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1">
            <div>
              <dt className="text-sm text-muted">{copy.clientLabel}</dt>
              <dd className="mt-0.5 font-semibold">{p.client}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">{copy.yearLabel}</dt>
              <dd className="mt-0.5 font-semibold">{p.year}</dd>
            </div>
            {p.link && (
              <div>
                <dt className="text-sm text-muted">{copy.linkLabel}</dt>
                <dd className="mt-0.5">
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold underline decoration-ink/30 hover:decoration-ink"
                  >
                    {p.link.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                    <ArrowUpRight aria-hidden className="size-4" />
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </div>
      </section>

      <div className={container}>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-ink sm:aspect-[16/9]">
          {cover ? (
            <Image src={cover.src} alt={cover.alt} fill priority sizes="(min-width: 1280px) 1216px, 100vw" className="object-cover object-top" />
          ) : (
            <div className="flex h-full items-center justify-center p-8 sm:p-12">
              <Mosaic id={p.serviceId} label={p.kind} className="h-full! w-auto!" />
            </div>
          )}
        </div>
      </div>

      <section aria-label="Case study" className={`${container} py-20 lg:py-28`}>
        <div className="grid gap-14 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 className="text-xl font-bold">{copy.builtTitle}</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.built.map((b) => (
                  <li key={b} className="rounded-full bg-mist px-3.5 py-1.5 font-medium">
                    {b}
                  </li>
                ))}
              </ul>
              {service && (
                <Link
                  href={`/services/${service.id}`}
                  className="mt-8 inline-flex items-center gap-1.5 font-semibold underline decoration-ink/25 hover:decoration-ink"
                >
                  {fill(copy.serviceLink, service.label.toLowerCase())}
                  <ArrowRight aria-hidden className="size-4" />
                </Link>
              )}
            </div>
          </aside>
          <div className="grid gap-14 lg:col-span-8">
            {chapters.map((c) => (
              <article key={c.key} className="grid gap-4 sm:grid-cols-[3.25rem_1fr]">
                <span aria-hidden className="mt-1.5 size-9 rounded-full" style={{ background: c.color }} />
                <div>
                  <h2 className="headline text-[clamp(1.9rem,3.2vw,2.6rem)]">{copy[c.title]}</h2>
                  <p className="mt-4 max-w-[40rem] text-lg leading-relaxed">{p[c.key]}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {gallery.length > 0 && (
          <ul className="mt-20 grid gap-5 md:grid-cols-2">
            {gallery.map((img) => (
              <li key={img.src} className="overflow-hidden rounded-[24px] bg-mist">
                <Image src={img.src} alt={img.alt} width={img.width} height={img.height} sizes="(min-width: 768px) 50vw, 100vw" className="h-auto w-full" />
              </li>
            ))}
          </ul>
        )}
      </section>

      <CtaBand
        title={copy.ctaTitle}
        body={fill(copy.ctaBody, service ? service.label.toLowerCase() : "project")}
        message={`Hi ${site.name}, I saw your ${p.kind.toLowerCase()} work and I'd like something similar.`}
        whatsapp={site.contact.whatsapp}
        ctaLabel={content.nav.headerCta}
        quoteLabel={content.servicePage.quoteCta}
      />

      {next && next.slug !== p.slug && (
        <nav aria-label="Next case study" className={`${container} pb-20 lg:pb-28`}>
          <Link
            href={`/work/${next.slug}`}
            className="group flex flex-wrap items-center justify-between gap-4 border-t-2 border-ink pt-6"
          >
            <span>
              <span className="block text-muted">{copy.nextLabel}</span>
              <span className="headline mt-1 block text-[clamp(1.8rem,3vw,2.4rem)]">
                {next.name} <span className="text-muted">· {next.kind}</span>
              </span>
            </span>
            <ArrowRight aria-hidden className="size-8 transition-transform duration-200 group-hover:translate-x-1.5" />
          </Link>
        </nav>
      )}
    </>
  );
}
