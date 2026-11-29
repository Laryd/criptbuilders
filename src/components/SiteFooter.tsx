import Link from "next/link";
import { projectTypes, realProjects, site } from "@/content/site";
import { container } from "@/lib/ui";
import { BeadString } from "./BeadString";
import { Logo } from "./Logo";

const pageLinks = [
  ["/#services", "Services"],
  realProjects.length > 0 ? ["/#work", "Work"] : ["/#about", "About"],
  ["/#prices", "Prices"],
  ["/#process", "Process"],
  ["/#faq", "FAQ"],
  ["/#contact", "Contact"],
];

export function SiteFooter() {
  return (
    <footer className="bg-ink text-white">
      <div className={`${container} on-dark grid gap-10 py-16 md:grid-cols-12`}>
        <div className="md:col-span-4">
          <Logo inverted />
          <p className="mt-4 max-w-[24rem] leading-relaxed text-night-text">{site.description}</p>
        </div>
        <nav aria-labelledby="footer-services" className="md:col-span-3">
          <h2 id="footer-services" className="font-sans font-semibold">
            What we build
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
            Site
          </h2>
          <ul className="mt-4 grid gap-2">
            {pageLinks.map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="text-night-text hover:text-white hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-3">
          <h2 className="font-sans font-semibold">Contact</h2>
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
          &copy; {site.year} {site.name}. All rights reserved.
        </p>
        <BeadString count={12} />
      </div>
    </footer>
  );
}
