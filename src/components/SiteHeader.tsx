"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import type { Content } from "@/content/site";
import type { BrandImage } from "@/lib/brand";
import { Logo } from "./Logo";
import { CurrencySelect, WhatsAppLink } from "./Money";

export function SiteHeader({
  name,
  logo,
  whatsapp,
  nav,
}: {
  name: string;
  logo: BrandImage;
  whatsapp: string;
  nav: Content["nav"];
}) {
  const [open, setOpen] = useState(false);
  const links = nav.links;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label={`${name} home`} className="shrink-0">
          <Logo image={logo} name={name} priority className="h-8 w-auto sm:h-10" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1 text-[0.95rem] font-medium">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="rounded-full px-3.5 py-2 transition-colors duration-150 hover:bg-mist">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <CurrencySelect />
          <WhatsAppLink
            number={whatsapp}
            message={nav.greeting}
            className="hidden items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-ink-2 sm:flex"
          >
            <MessageCircle aria-hidden className="size-4" />
            {nav.headerCta}
          </WhatsAppLink>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="grid size-11 place-items-center rounded-full bg-mist lg:hidden"
          >
            {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-ink/10 lg:hidden">
          <ul className="mx-auto max-w-7xl px-4 py-2 sm:px-6">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-ink/10 py-3.5 text-lg font-medium"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
