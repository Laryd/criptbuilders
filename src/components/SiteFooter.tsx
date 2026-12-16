import Link from "next/link";
import { ArrowUp, MessageCircle } from "lucide-react";
import type { Content } from "@/content/site";
import type { BrandImage } from "@/lib/brand";
import { container } from "@/lib/ui";
import { BeadString } from "./BeadString";
import { Logo } from "./Logo";
import { WhatsAppLink } from "./Money";

const link = "text-night-text hover:text-white hover:underline";

export function SiteFooter({ content, logo }: { content: Content; logo: BrandImage }) {
  const { site, nav, projectTypes, payments } = content;
  const socials = nav.socials.filter((s) => s.label && s.href);

  return (
    <footer className="bg-ink text-white">
      <div className={`${container} on-dark grid gap-10 pt-16 pb-12 md:grid-cols-12`}>
        <div className="md:col-span-4">
          <Logo image={logo} name={site.name} className="h-10 w-auto" />
          <p className="mt-4 max-w-[24rem] leading-relaxed text-night-text">{site.description}</p>
          <WhatsAppLink
            number={site.contact.whatsapp}
            message={nav.greeting}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-ink transition-colors duration-150 hover:bg-white"
          >
            <MessageCircle aria-hidden className="size-5" />
            {nav.headerCta}
          </WhatsAppLink>
          {socials.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {socials.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-night-text transition-colors duration-150 hover:border-white hover:text-white"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <nav aria-labelledby="footer-services" className="md:col-span-3">
          <h2 id="footer-services" className="font-sans font-semibold">
            {nav.footerServicesTitle}
          </h2>
          <ul className="mt-4 grid gap-2">
            {projectTypes.map((p) => (
              <li key={p.id}>
                <Link href={`/services/${p.id}`} className={link}>
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="footer-site" className="md:col-span-2">
          <h2 id="footer-site" className="font-sans font-semibold">
            {nav.footerSiteTitle}
          </h2>
          <ul className="mt-4 grid gap-2">
            {nav.links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={link}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-3">
          <h2 className="font-sans font-semibold">{nav.footerContactTitle}</h2>
          <div className="mt-4 grid gap-2 text-night-text">
            <a href={`mailto:${site.contact.email}`} className={link}>
              {site.contact.email}
            </a>
            <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className={link}>
              {site.contact.phone}
            </a>
            <p>{site.contact.location}</p>
            <p>{site.contact.hours}</p>
          </div>
        </div>
      </div>

      {payments.methods.length > 0 && (
        <div className={`${container} flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-white/15 py-6`}>
          <h2 className="mr-2 font-sans text-sm font-semibold">{nav.footerPayTitle}</h2>
          <ul className="flex flex-wrap gap-2">
            {payments.methods.map((m) => (
              <li key={m.name} className="rounded-full bg-white/10 px-3.5 py-1.5 text-sm text-night-text">
                {m.name}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div
        className={`${container} on-dark flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 pb-24 text-sm text-night-text`}
      >
        <p>
          &copy; {site.year} {site.name}. {nav.copyright}
        </p>
        <BeadString count={12} className="hidden sm:flex" />
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <li>
            <Link href="/#contact" className={link}>
              {nav.footerQuote}
            </Link>
          </li>
          <li>
            <a href="#main" className={`${link} inline-flex items-center gap-1.5`}>
              {nav.backToTop}
              <ArrowUp aria-hidden className="size-4" />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
