import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { Price, WhatsAppLink } from "@/components/Money";
import { Mosaic } from "@/components/Mosaic";
import { fill, formatKes } from "@/content/site";
import { findProjectType, getContent } from "@/lib/content";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { beadCycle, btnPrimary, btnSecondary, container, pageHeading, sectionHeading } from "@/lib/ui";

const stepColors = ["#d7262e", "#f2842b", "#f5c400", "#14915a", "#1f4fb8"];

export async function generateStaticParams() {
  const { projectTypes } = await getContent();
  return projectTypes.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PageProps<"/services/[id]">): Promise<Metadata> {
  const { id } = await params;
  const content = await getContent();
  const { site } = content;
  const p = findProjectType(content, id);
  if (!p) return {};
  const description = `${p.page.intro.split(". ")[0]}. From ${formatKes(p.fromPrice)}, ready in ${p.timeline}.`;
  return {
    title: p.page.title,
    description,
    alternates: { canonical: `/services/${p.id}` },
    openGraph: { title: `${p.page.title} | ${site.name}`, description, url: `/services/${p.id}` },
  };
}

function joinList(items: string[]) {
  const lower = items.map((i) => i.toLowerCase());
  return lower.length > 1 ? `${lower.slice(0, -1).join(", ")} and ${lower.at(-1)}` : lower[0];
}

export default async function ServicePage({ params }: PageProps<"/services/[id]">) {
  const { id } = await params;
  const content = await getContent();
  const { site, servicePage: copy, projects, projectTypes, process, commitments } = content;
  const p = findProjectType(content, id);
  if (!p) notFound();

  const whatsapp = site.contact.whatsapp;
  const message = `Hi ${site.name}, I'd like a quote for a ${p.label.toLowerCase()}. I saw it starts from {{price:${p.id}}}.`;
  const related = projects.filter((w) => w.serviceId === p.id && !w.example);
  const others = projectTypes.filter((o) => o.id !== p.id);

  return (
    <>
      <JsonLd data={serviceSchema(site, p)} />
      <JsonLd data={faqSchema(p.page.faqs, projectTypes)} />
      <JsonLd
        data={breadcrumbSchema(site.url, [
          { name: "Home", path: "/" },
          { name: p.label, path: `/services/${p.id}` },
        ])}
      />

      {/* Hero */}
      <section className={`${container} pt-8 pb-20 lg:pt-12 lg:pb-24`}>
        <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/#services", label: "Services" }, { label: p.label }]} />
        <div className="mt-10 grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <h1 className={pageHeading}>{p.page.headline}</h1>
            <p className="mt-6 max-w-[38rem] text-lg leading-relaxed text-muted sm:text-xl">{p.page.intro}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <WhatsAppLink number={whatsapp} message={message} className={btnPrimary}>
                <MessageCircle aria-hidden className="size-5" />
                {copy.askCta}
              </WhatsAppLink>
              <Link href="/#contact" className={btnSecondary}>
                {copy.quoteCta}
              </Link>
            </div>
          </div>

          <aside aria-label="Price and timeline" className="on-dark rounded-[28px] bg-ink p-6 text-white sm:p-8 lg:col-span-5">
            <div className="mx-auto max-w-[15rem]">
              <Mosaic id={p.id} label={p.label} />
            </div>
            <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-white/15 pt-5">
              <div>
                <dt className="text-sm text-night-text">{copy.priceLabel}</dt>
                <dd className="headline mt-1 text-[clamp(1.4rem,6vw,1.75rem)] whitespace-nowrap text-bead-yellow">
                  <Price kes={p.fromPrice} localPrices={p.localPrices} />
                </dd>
              </div>
              <div>
                <dt className="text-sm text-night-text">{copy.timelineLabel}</dt>
                <dd className="mt-1 text-lg font-semibold">{p.timeline}</dd>
              </div>
            </dl>
            <p className="mt-5 text-[0.95rem] leading-relaxed text-night-text">
              {copy.quoteNote}
            </p>
          </aside>
        </div>
      </section>

      {/* What it fixes */}
      <section aria-labelledby="fixes-title" className="bg-bead-blue py-20 text-white lg:py-24">
        <div className={`${container} on-dark grid gap-10 lg:grid-cols-12`}>
          <h2 id="fixes-title" className={`${sectionHeading} lg:col-span-4`}>
            {copy.fixesTitle}
          </h2>
          <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:col-span-8">
            {p.page.fixes.map((f, i) => (
              <li key={f} className="flex gap-4 text-lg leading-relaxed">
                <span
                  aria-hidden
                  className="mt-1.5 size-4 shrink-0 rounded-full ring-4 ring-white/20"
                  style={{ background: i % 2 ? "#f5c400" : "#f2842b" }}
                />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Features */}
      <section aria-labelledby="features-title" className="py-20 lg:py-28">
        <div className={`${container} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 id="features-title" className={sectionHeading}>
                {copy.featuresTitle}
              </h2>
              {p.page.forWho.length > 0 && (
                <p className="mt-5 max-w-[24rem] text-lg leading-relaxed text-muted">
                  {copy.forWhoPrefix} {joinList(p.page.forWho)}.
                </p>
              )}
            </div>
          </div>
          <div className="lg:col-span-8">
            {p.page.features.map((f, i) => (
              <article
                key={f.title}
                className="grid gap-3 border-t-2 border-ink/10 py-8 first:border-t-0 first:pt-0 sm:grid-cols-[3.25rem_1fr]"
              >
                <span aria-hidden className="mt-1 size-9 rounded-full" style={{ background: beadCycle[i % beadCycle.length] }} />
                <div>
                  <h3 className="text-[1.6rem] leading-tight font-bold tracking-tight">{f.title}</h3>
                  <p className="mt-2 max-w-[38rem] text-lg leading-relaxed text-muted">{f.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Process and commitments */}
      <section aria-labelledby="how-title" className="bg-ink py-20 text-white lg:py-24">
        <div className={`${container} on-dark`}>
          <h2 id="how-title" className={sectionHeading}>
            {copy.howTitle}
          </h2>
          <ol className="mt-12 grid gap-y-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-x-8">
            {process.map((step, i) => (
              <li key={step.title}>
                <span
                  aria-hidden
                  className="headline grid size-11 place-items-center rounded-full text-lg text-ink"
                  style={{ background: stepColors[i % stepColors.length] }}
                >
                  {i + 1}
                </span>
                <h3 className="mt-4 text-xl font-bold">
                  <span className="sr-only">Step {i + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-2 leading-relaxed text-night-text">{step.body}</p>
              </li>
            ))}
          </ol>
          <ul aria-label="Included with every project" className="mt-16 flex flex-wrap gap-2 border-t border-white/15 pt-8">
            {commitments.map((c) => (
              <li key={c.title} className="rounded-full bg-white/10 px-4 py-2 font-medium">
                {c.title}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Related work: only real projects are listed */}
      {related.length > 0 && (
        <section aria-labelledby="related-title" className="pt-20 lg:pt-28">
          <div className={container}>
            <h2 id="related-title" className={sectionHeading}>
              {fill(copy.relatedTitle, p.label)}
            </h2>
            <ul className="mt-10 grid gap-5 md:grid-cols-3">
              {related.map((w) => (
                <li key={w.slug} className="rounded-[24px] bg-mist p-7">
                  <h3 className="text-2xl font-bold tracking-tight">
                    <Link href={`/work/${w.slug}`} className="hover:underline">
                      {w.name}
                    </Link>
                  </h3>
                  <p className="mt-1 text-muted">{w.client}</p>
                  <p className="mt-4 leading-relaxed">{w.summary}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="py-20 lg:py-28">
        <div className={`${container} grid gap-10 lg:grid-cols-12`}>
          <h2 id="faq-title" className={`${sectionHeading} lg:col-span-4`}>
            {copy.faqTitle}
          </h2>
          <div className="lg:col-span-8">
            <FaqList items={p.page.faqs} />
          </div>
        </div>
      </section>

      <CtaBand
        title={fill(copy.ctaTitle, p.label.toLowerCase())}
        body={fill(copy.ctaBody, p.label.toLowerCase())}
        message={message}
        whatsapp={whatsapp}
        ctaLabel={content.nav.headerCta}
        quoteLabel={copy.quoteCta}
      />

      {/* Other services */}
      <nav aria-labelledby="others-title" className="pb-20 lg:pb-28">
        <div className={container}>
          <h2 id="others-title" className="text-2xl font-bold tracking-tight">
            {copy.othersTitle}
          </h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {others.map((o) => (
              <li key={o.id}>
                <Link
                  href={`/services/${o.id}`}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-ink/15 px-4 py-2 font-semibold transition-colors duration-150 hover:border-ink"
                >
                  {o.label}
                  <span className="font-normal text-muted">
                    {copy.othersFrom} <Price kes={o.fromPrice} localPrices={o.localPrices} />
                  </span>
                  <ArrowRight aria-hidden className="size-4" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}
