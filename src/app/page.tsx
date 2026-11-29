import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BeadString } from "@/components/BeadString";
import { HeroBuilder } from "@/components/HeroBuilder";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { Mosaic } from "@/components/Mosaic";
import { QuoteForm } from "@/components/QuoteForm";
import {
  audiences,
  commitments,
  getProjectType,
  faqs,
  formatKes,
  founder,
  process,
  projectTypes,
  realProjects,
  services,
  site,
  stack,
} from "@/content/site";
import { businessSchema, faqSchema } from "@/lib/schema";
import { container, sectionHeading } from "@/lib/ui";
import { whatsappUrl } from "@/lib/whatsapp";

const audienceColors = ["#d7262e", "#f2842b", "#f5c400", "#14915a", "#1f4fb8"];
const serviceColors = ["#d7262e", "#1f4fb8", "#f2842b", "#14915a", "#f5c400", "#141414"];

export default function Home() {
  return (
    <>
      <JsonLd data={businessSchema()} />
      <JsonLd data={faqSchema(faqs)} />

        {/* Hero */}
        <section id="top" className={`${container} pt-10 pb-20 lg:pt-16 lg:pb-28`}>
          <HeroBuilder>
            <h1 className="headline text-[clamp(2.75rem,6vw,5rem)]">
              Your website or system, built properly and priced upfront
            </h1>
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted sm:text-xl">
              Websites, school and SACCO systems, POS and apps for Kenyan businesses. Written quote
              before we start, you own everything at launch, and M-Pesa built in where you need it.
            </p>
          </HeroBuilder>
        </section>

        <div className={container}>
          <BeadString count={96} />
        </div>

        {/* Services */}
        <section id="services" aria-labelledby="services-title" className="py-20 lg:py-28">
          <div className={`${container} grid gap-12 lg:grid-cols-12`}>
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <h2 id="services-title" className={sectionHeading}>
                  What we build
                </h2>
                <p className="mt-5 max-w-[24rem] text-lg leading-relaxed text-muted">
                  The website your customers see, and the system your team works in behind it.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              {services.map((s, i) => (
                <article
                  key={s.title}
                  className="grid gap-4 border-t-2 border-ink/10 py-6 first:border-t-0 sm:py-9 first:pt-0 sm:grid-cols-[3.25rem_1fr]"
                >
                  <span
                    aria-hidden
                    className="mt-1 hidden size-9 rounded-full sm:block"
                    style={{ background: serviceColors[i % serviceColors.length] }}
                  />
                  <div>
                    <h3 className="text-[1.75rem] leading-tight font-bold tracking-tight">{s.title}</h3>
                    <p className="mt-2 max-w-[38rem] text-lg leading-relaxed text-muted">{s.summary}</p>
                    <ul className="mt-5 hidden flex-wrap gap-2 sm:flex">
                      {s.items.map((item) => (
                        <li key={item} className="rounded-full bg-mist px-3.5 py-1.5 text-[0.95rem] font-medium">
                          {item}
                        </li>
                      ))}
                    </ul>
                    {s.pages && (
                      <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                        {s.pages.map((id) => {
                          const pt = getProjectType(id);
                          return pt ? (
                            <li key={id}>
                              <Link
                                href={`/services/${id}`}
                                className="inline-flex items-center gap-1.5 font-semibold underline decoration-ink/25 hover:decoration-ink"
                              >
                                {pt.label}: what&rsquo;s included
                                <ArrowRight aria-hidden className="size-4" />
                              </Link>
                            </li>
                          ) : null;
                        })}
                      </ul>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Audiences */}
        <section aria-labelledby="audiences-title" className="bg-bead-blue py-20 text-white lg:py-24">
          <div className={`${container} on-dark`}>
            <h2 id="audiences-title" className={sectionHeading}>
              Who we build for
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

        {/* Work: only shown once there is at least one real project */}
        {realProjects.length > 0 && (
        <section id="work" aria-labelledby="work-title" className="py-20 lg:py-28">
          <div className={container}>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 id="work-title" className={sectionHeading}>
                Recent work
              </h2>
              <p className="max-w-[26rem] text-lg leading-relaxed text-muted">
                A few of the websites and systems we have built, and what changed for the client.
              </p>
            </div>

            <ul className="mt-12 grid gap-5 md:grid-cols-3">
              {realProjects.map((p, i) => (
                <li key={p.slug} className="group relative flex flex-col rounded-[24px] bg-mist p-3">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-ink">
                    {p.images?.[0] ? (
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
                      <p className="font-semibold" style={{ color: ["#d7262e", "#1f4fb8", "#14915a"][i % 3] }}>
                        {p.kind}
                      </p>
                      {p.example && (
                        <p className="rounded-full border border-dashed border-ink/30 px-2.5 py-0.5 text-xs font-medium text-muted">
                          Example entry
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
                      Read the case study
                      <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
        )}

        {/* Founder */}
        <section id="about" aria-labelledby="about-title" className="py-20 lg:py-28">
          <div className={`${container} grid items-center gap-10 lg:grid-cols-12`}>
            <div className="lg:col-span-4">
              <div className="relative mx-auto aspect-square w-full max-w-[18rem] overflow-hidden rounded-[28px] bg-ink lg:mx-0">
                {founder.photo ? (
                  <Image src={founder.photo} alt={founder.name} fill sizes="18rem" className="object-cover" />
                ) : (
                  <div aria-hidden className="headline grid h-full place-items-center text-[6rem] text-bead-yellow">
                    {founder.name.charAt(0)}
                  </div>
                )}
              </div>
            </div>
            <div className="lg:col-span-8">
              <h2 id="about-title" className={sectionHeading}>
                Who builds your project
              </h2>
              {founder.paragraphs.map((para) => (
                <p key={para.slice(0, 24)} className="mt-5 max-w-[40rem] text-lg leading-relaxed text-muted">
                  {para}
                </p>
              ))}
              <p className="mt-6 font-semibold">
                {founder.name}, {founder.role}
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {founder.facts.map((f) => (
                  <li key={f} className="rounded-full bg-mist px-3.5 py-1.5 text-[0.95rem] font-medium">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Commitments */}
        <section aria-labelledby="commit-title" className="pb-20 lg:pb-28">
          <div className={`${container} grid gap-12 lg:grid-cols-12`}>
            <div className="lg:col-span-4">
              <h2 id="commit-title" className={sectionHeading}>
                What you can count on
              </h2>
              <p className="mt-5 max-w-[24rem] text-lg leading-relaxed text-muted">
                Hiring a developer shouldn&rsquo;t feel like a gamble. This is how every project works with us.
              </p>
            </div>
            <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
              {commitments.map((c) => (
                <li key={c.title} className="flex gap-4 border-t-2 border-ink py-7">
                  <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-bead-green text-white">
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
            <div className="rounded-[28px] bg-bead-red px-6 py-12 text-white sm:px-10 lg:px-14 lg:py-16">
              <div className="on-dark grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <h2 id="prices-title" className={sectionHeading}>
                    Starting prices
                  </h2>
                  <p className="mt-5 text-lg leading-relaxed text-white">
                    Every project gets a written quote before work starts. These are where prices
                    begin; yours depends on what you need.
                  </p>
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
                        <span className="text-base font-semibold text-white">from </span>
                        {formatKes(p.fromPrice)}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" aria-labelledby="process-title" className="bg-ink py-20 text-white lg:py-28">
          <div className={`${container} on-dark`}>
            <h2 id="process-title" className={sectionHeading}>
              How a project runs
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

            <div className="mt-20 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-white/15 pt-8">
              <h3 className="mr-4 text-lg font-bold">Tools we build with</h3>
              <ul className="flex flex-wrap gap-2">
                {stack.map((t) => (
                  <li key={t} className="rounded-full border border-white/20 px-3.5 py-1.5 text-sm text-night-text">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" aria-labelledby="faq-title" className="py-20 lg:py-28">
          <div className={`${container} grid gap-10 lg:grid-cols-12`}>
            <div className="lg:col-span-4">
              <h2 id="faq-title" className={sectionHeading}>
                Questions clients ask
              </h2>
            </div>
            <div className="lg:col-span-8">
              <FaqList items={faqs} />
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" aria-labelledby="contact-title" className="pb-20 lg:pb-28">
          <div className={container}>
            <BeadString count={96} className="mb-20" />
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h2 id="contact-title" className={sectionHeading}>
                  Tell us what you&rsquo;re building
                </h2>
                <p className="mt-5 max-w-[30rem] text-lg leading-relaxed text-muted">
                  Fill this in and WhatsApp opens with your message ready. Or reach us directly.
                </p>
                <ul className="mt-10 grid gap-4 text-lg">
                  <li>
                    <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 font-semibold hover:underline">
                      <MessageCircle aria-hidden className="size-5 text-bead-green" />
                      WhatsApp {site.contact.phone}
                    </a>
                  </li>
                  <li>
                    <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-3 hover:underline">
                      <Phone aria-hidden className="size-5 text-bead-blue" />
                      Call {site.contact.phone}
                    </a>
                  </li>
                  <li>
                    <a href={`mailto:${site.contact.email}`} className="inline-flex items-center gap-3 hover:underline">
                      <Mail aria-hidden className="size-5 text-bead-red" />
                      {site.contact.email}
                    </a>
                  </li>
                  <li className="inline-flex items-center gap-3 text-muted">
                    <MapPin aria-hidden className="size-5 text-bead-orange" />
                    {site.contact.location}
                  </li>
                  <li className="inline-flex items-center gap-3 text-muted">
                    <Clock aria-hidden className="size-5 text-ink" />
                    {site.contact.hours}
                  </li>
                </ul>
              </div>
              <div className="rounded-[28px] bg-mist p-6 sm:p-10 lg:col-span-7">
                <QuoteForm />
              </div>
            </div>
          </div>
        </section>
    </>
  );
}
