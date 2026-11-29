import Link from "next/link";
import type { Content } from "@/content/site";
import type { BrandImage } from "@/lib/brand";
import { container } from "@/lib/ui";
import { BeadString } from "./BeadString";
import { Logo } from "./Logo";

export function SiteFooter({ content, logo }: { content: Content; logo: BrandImage }) {
  const { site, nav, projectTypes } = content;
  return (
    <footer className="bg-ink text-white">
      <div className={`${container} on-dark grid gap-10 py-16 md:grid-cols-12`}>
        <div className="md:col-span-4">
          <Logo image={logo} name={site.name} className="h-10 w-auto" />
          <p className="mt-4 max-w-[24rem] leading-relaxed text-night-text">{site.description}</p>
        </div>
        <nav aria-labelledby="footer-services" className="md:col-span-3">
          <h2 id="footer-services" className="font-sans font-semibold">
            {nav.footerServicesTitle}
          </h2>
          <ul className="mt-4 grid gap-2">
            {projectTypes.map((p) => (
              <li key={p.id}>
                <Link href={`/services/${p.id}`} className="text-night-text hover:text-white hover:underline">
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
                <Link href={l.href} className="text-night-text hover:text-white hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-3">
          <h2 className="font-sans font-semibold">{nav.footerContactTitle}</h2>
          <div className="mt-4 grid gap-2 text-night-text">
            <a href={`mailto:${site.contact.email}`} className="hover:text-white hover:underline">
              {site.contact.email}
            </a>
            <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="hover:text-white hover:underline">
              {site.contact.phone}
            </a>
            <p>{site.contact.location}</p>
            <p>{site.contact.hours}</p>
          </div>
        </div>
      </div>
      <div
        className={`${container} flex flex-wrap items-center justify-between gap-4 border-t border-white/15 py-6 text-sm text-night-text`}
      >
        <p>
          &copy; {site.year} {site.name}. {nav.copyright}
        </p>
        <BeadString count={12} />
      </div>
    </footer>
  );
}
