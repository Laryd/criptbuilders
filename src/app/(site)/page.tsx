import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BeadString } from "@/components/BeadString";
import { CtaBand } from "@/components/CtaBand";
import { EstimateQuiz } from "@/components/EstimateQuiz";
import { Eyebrow } from "@/components/Eyebrow";
import { TechMarquee } from "@/components/TechMarquee";
import { HeroBuilder } from "@/components/HeroBuilder";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { Mosaic } from "@/components/Mosaic";
import { CurrencyNote, Price, WhatsAppLink } from "@/components/Money";
import { fill } from "@/content/site";
import { findProjectType, getContent } from "@/lib/content";
import { businessSchema, faqSchema } from "@/lib/schema";
import { container, sectionHeading } from "@/lib/ui";

const audienceColors = ["#9e3635", "#e39b1b", "#ffcc00", "#b4523c", "#5c1d24"];
const serviceColors = ["#9e3635", "#5c1d24", "#e39b1b", "#b4523c", "#ffcc00", "#141414"];
// Light beads carry dark numbers.
const lightBeads = new Set(["#e39b1b", "#ffcc00"]);
const pad = (n: number) => String(n).padStart(2, "0");

export default async function Home() {
  const content = await getContent();
  const { home, nav, site, services, audiences, projects, portfolio, commitments, projectTypes, payments, process, stack, faqs, budgets } =
    content;
  const realProjects = projects.filter((p) => !p.example);

  return (
    <>
      <JsonLd data={businessSchema(content)} />
      <JsonLd data={faqSchema(faqs, projectTypes)} />

        {/* Hero */}
        <section id="top" className={`${container} pt-10 pb-20 lg:pt-16 lg:pb-28`}>
          <HeroBuilder projectTypes={projectTypes} copy={home.hero} siteName={site.name} whatsapp={site.contact.whatsapp}>
            <h1 className="headline text-[clamp(2.75rem,6vw,5rem)]">{home.hero.headline}</h1>
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted sm:text-xl">{home.hero.intro}</p>
          </HeroBuilder>
        </section>

        <TechMarquee label={home.stackLabel} items={stack} />

        {/* Services */}
        <section id="services" aria-labelledby="services-title" className="py-20 lg:py-28">
          <div className={container}>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <Eyebrow>{home.services.eyebrow}</Eyebrow>
                <h2 id="services-title" className={sectionHeading}>
                  {home.services.title}
                </h2>
              </div>
              <p className="max-w-[26rem] text-lg leading-relaxed text-muted">{home.services.intro}</p>
            </div>

            <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {services.map((s, i) => {
                const color = serviceColors[i % serviceColors.length];
                return (
                  <li key={s.title} className="flex flex-col rounded-[24px] bg-mist p-7 sm:p-8">
                    <span
                      aria-hidden
                      className={`headline grid size-12 place-items-center rounded-full text-lg ${
                        lightBeads.has(color) ? "text-ink" : "text-white"
                      }`}
                      style={{ background: color }}
                    >
                      {pad(i + 1)}
                    </span>
                    <h3 className="mt-6 text-[1.6rem] leading-tight font-bold tracking-tight">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{s.summary}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {s.items.map((item) => (
                        <li key={item} className="rounded-full bg-white px-3 py-1 text-[0.9rem] font-medium">
                          {item}
                        </li>
                      ))}
                    </ul>
                    <ul className="mt-auto grid gap-2 pt-7">
                      {s.pages.length > 0 ? (
                        s.pages.map((id) => {
                          const pt = findProjectType(content, id);
                          return pt ? (
                            <li key={id}>
                              <Link
                                href={`/services/${id}`}
                                className="group font-semibold underline decoration-ink/25 hover:decoration-ink"
                              >
                                {fill(home.services.pageLink, pt.label)}
                                <ArrowRight aria-hidden className="ml-1.5 inline size-4 align-[-3px] transition-transform duration-200 group-hover:translate-x-1" />
                              </Link>
                            </li>
                          ) : null;
                        })
                      ) : (
                        <li>
                          <a
                            href="#contact"
                            className="group font-semibold underline decoration-ink/25 hover:decoration-ink"
                          >
                            {home.services.askLink}
                            <span className="sr-only">: {s.title}</span>
                            <ArrowRight aria-hidden className="ml-1.5 inline size-4 align-[-3px] transition-transform duration-200 group-hover:translate-x-1" />
                          </a>
                        </li>
                      )}
                    </ul>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* Audiences */}
        <section aria-labelledby="audiences-title" className="bg-wine py-20 text-white lg:py-24">
          <div className={`${container} on-dark`}>
            <Eyebrow color="#ffcc00">{home.audiences.eyebrow}</Eyebrow>
            <h2 id="audiences-title" className={sectionHeading}>
              {home.audiences.title}
            </h2>
            <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
              {audiences.map((a, i) => (
                <li key={a.name}>
                  <span
                    aria-hidden
                    className="block size-12 rounded-full ring-4 ring-white/20"
                    style={{ background: i === 4 ? "#141414" : audienceColors[i] }}
                  />
                  <h3 className="mt-5 text-xl font-bold">{a.name}</h3>
                  <p className="mt-2 leading-relaxed text-white/80">{a.builds}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Portfolio: only shown once there is at least one sample */}
        {portfolio.length > 0 && (
          <section id="portfolio" aria-labelledby="portfolio-title" className="pt-20 lg:pt-28">
            <div className={container}>
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div>
                  <Eyebrow>{home.portfolio.eyebrow}</Eyebrow>
                  <h2 id="portfolio-title" className={sectionHeading}>
                    {home.portfolio.title}
                  </h2>
                </div>
                <p className="max-w-[26rem] text-lg leading-relaxed text-muted">{home.portfolio.intro}</p>
              </div>
              <PortfolioGrid items={portfolio} allLabel={home.portfolio.allLabel} viewLabel={home.portfolio.viewLabel} />
            </div>
          </section>
        )}

        {/* Work: only shown once there is at least one real project */}
        {realProjects.length > 0 && (
        <section id="work" aria-labelledby="work-title" className="pt-20 lg:pt-28">
          <div className={container}>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <Eyebrow>{home.work.eyebrow}</Eyebrow>
                <h2 id="work-title" className={sectionHeading}>
                  {home.work.title}
                </h2>
              </div>
              <p className="max-w-[26rem] text-lg leading-relaxed text-muted">{home.work.intro}</p>
            </div>

            <ul className="mt-12 grid gap-5 md:grid-cols-3">
              {realProjects.map((p, i) => (
                <li key={p.slug} className="group relative flex flex-col rounded-[24px] bg-mist p-3">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-ink">
                    {p.images[0] ? (
                      <Image
                        src={p.images[0].src}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="grid h-full place-items-center p-6">
                        <Mosaic id={p.serviceId} label={p.kind} className="max-w-[11rem]" />
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col px-4 pt-5 pb-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-semibold" style={{ color: ["#9e3635", "#5c1d24", "#b4523c"][i % 3] }}>
                        {p.kind}
                      </p>
                      {p.example && (
                        <p className="rounded-full border border-dashed border-ink/30 px-2.5 py-0.5 text-xs font-medium text-muted">
                          {home.work.exampleBadge}
                        </p>
                      )}
                    </div>
                    <h3 className="mt-3 text-2xl font-bold tracking-tight">
                      <Link href={`/work/${p.slug}`} className="after:absolute after:inset-0 after:rounded-[24px]">
                        {p.name}
                      </Link>
                    </h3>
                    <p className="mt-1 text-muted">{p.client}</p>
                    <p className="mt-4 leading-relaxed">{p.summary}</p>
                    <p className="mt-auto inline-flex items-center gap-1.5 pt-6 font-semibold">
                      {home.work.readMore}
                      <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
        )}

        {/* Commitments */}
        <section aria-labelledby="commit-title" className="py-20 lg:py-28">
          <div className={`${container} grid gap-12 lg:grid-cols-12`}>
            <div className="lg:col-span-4">
              <Eyebrow color="#14915a">{home.commitments.eyebrow}</Eyebrow>
              <h2 id="commit-title" className={sectionHeading}>
                {home.commitments.title}
              </h2>
              <p className="mt-5 max-w-[24rem] text-lg leading-relaxed text-muted">{home.commitments.intro}</p>
            </div>
            <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
              {commitments.map((c) => (
                <li key={c.title} className="flex gap-4 border-t-2 border-ink py-7">
                  <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-whatsapp text-white">
                    <Check className="size-5" strokeWidth={3} />
                  </span>
                  <div>
                    <h3 className="text-[1.4rem] leading-tight font-bold tracking-tight">{c.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{c.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Prices */}
        <section id="prices" aria-labelledby="prices-title" className="pb-20 lg:pb-28">
          <div className={container}>
            <div className="rounded-[28px] bg-brand px-6 py-12 text-white sm:px-10 lg:px-14 lg:py-16">
              <div className="on-dark grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <Eyebrow color="#ffcc00">{home.prices.eyebrow}</Eyebrow>
                  <h2 id="prices-title" className={sectionHeading}>
                    {home.prices.title}
                  </h2>
                  <p className="mt-5 text-lg leading-relaxed text-white">{home.prices.intro}</p>
                  <CurrencyNote className="mt-4 text-[0.95rem] leading-relaxed text-white/85" />
                </div>
                <ul className="divide-y divide-white/25 border-y border-white/25 lg:col-span-8">
                  {projectTypes.map((p) => (
                    <li key={p.id} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
                      <div>
                        <Link href={`/services/${p.id}`} className="text-lg font-semibold underline decoration-white/40 hover:decoration-white">
                          {p.label}
                        </Link>
                        <p className="text-white">{p.timeline}</p>
                      </div>
                      <p className="headline text-2xl sm:text-[1.75rem]">
                        <span className="text-base font-semibold text-white">{home.prices.fromLabel} </span>
                        <Price kes={p.fromPrice} localPrices={p.localPrices} />
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              {payments.methods.length > 0 && (
                <div className="on-dark mt-12 grid gap-6 border-t border-white/25 pt-10 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <h3 className="text-2xl font-bold tracking-tight">{payments.title}</h3>
                    <p className="mt-2 leading-relaxed text-white">{payments.intro}</p>
                  </div>
                  <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
                    {payments.methods.map((m) => (
                      <li key={m.name} className="rounded-[18px] bg-white/12 px-5 py-4">
                        <p className="font-semibold">{m.name}</p>
                        {m.detail && <p className="mt-0.5 text-[0.95rem] text-white/85">{m.detail}</p>}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" aria-labelledby="process-title" className="bg-ink py-20 text-white lg:py-28">
          <div className={`${container} on-dark`}>
            <Eyebrow color="#ffcc00">{home.process.eyebrow}</Eyebrow>
            <h2 id="process-title" className={sectionHeading}>
              {home.process.title}
            </h2>
            <ol className="relative mt-14 grid gap-y-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-x-8">
              <span aria-hidden className="absolute top-6 right-6 left-6 hidden h-0.5 bg-white/25 lg:block" />
              {process.map((step, i) => (
                <li key={step.title} className="relative">
                  <span
                    aria-hidden
                    className="headline grid size-12 place-items-center rounded-full text-xl text-ink"
                    style={{ background: audienceColors[i] }}
                  >
                    {i + 1}
                  </span>
                  <h3 className="mt-5 text-xl font-bold">
                    <span className="sr-only">Step {i + 1}: </span>
                    {step.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-night-text">{step.body}</p>
                </li>
              ))}
            </ol>

          </div>
        </section>

        {/* Contact */}
        <section id="contact" aria-labelledby="contact-title" className="py-20 lg:py-28">
          <div className={container}>
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Eyebrow>{home.contact.eyebrow}</Eyebrow>
                <h2 id="contact-title" className={sectionHeading}>
                  {home.contact.title}
                </h2>
                <p className="mt-5 max-w-[30rem] text-lg leading-relaxed text-muted">{home.contact.intro}</p>
                <ul className="mt-10 grid gap-4 text-lg">
                  <li>
                    <WhatsAppLink number={site.contact.whatsapp} className="inline-flex items-center gap-3 font-semibold hover:underline">
                      <MessageCircle aria-hidden className="size-5 text-whatsapp" />
                      WhatsApp {site.contact.phone}
                    </WhatsAppLink>
                  </li>
                  <li>
                    <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-3 hover:underline">
                      <Phone aria-hidden className="size-5 text-wine" />
                      Call {site.contact.phone}
                    </a>
                  </li>
                  <li>
                    <a href={`mailto:${site.contact.email}`} className="inline-flex items-center gap-3 hover:underline">
                      <Mail aria-hidden className="size-5 text-brand" />
                      {site.contact.email}
                    </a>
                  </li>
                  <li className="inline-flex items-center gap-3 text-muted">
                    <MapPin aria-hidden className="size-5 text-amber" />
                    {site.contact.location}
                  </li>
                  <li className="inline-flex items-center gap-3 text-muted">
                    <Clock aria-hidden className="size-5 text-ink" />
                    {site.contact.hours}
                  </li>
                </ul>
              </div>
              <div className="rounded-[28px] bg-mist p-6 sm:p-10 lg:col-span-7 lg:flex lg:min-h-[36rem] lg:flex-col">
                <EstimateQuiz
                  copy={home.form}
                  projectTypes={projectTypes}
                  budgets={budgets}
                  siteName={site.name}
                  whatsapp={site.contact.whatsapp}
                />
              </div>
            </div>
          </div>
        </section>
        {/* FAQ */}
        <section id="faq" aria-labelledby="faq-title" className="pb-20 lg:pb-28">
          <div className={`${container} grid gap-10 lg:grid-cols-12`}>
            <div className="lg:col-span-4">
              <Eyebrow>{home.faq.eyebrow}</Eyebrow>
              <h2 id="faq-title" className={sectionHeading}>
                {home.faq.title}
              </h2>
            </div>
            <div className="lg:col-span-8">
              <FaqList items={faqs} />
            </div>
          </div>
        </section>

        <div className={`${container} pb-20 lg:pb-28`}>
          <BeadString count={96} />
        </div>

        {/* Closing call to action */}
        <CtaBand
          title={home.finalCta.title}
          body={home.finalCta.body}
          message={nav.greeting}
          whatsapp={site.contact.whatsapp}
          ctaLabel={home.finalCta.whatsapp}
          quoteLabel={home.finalCta.quote}
        />
    </>
  );
}
