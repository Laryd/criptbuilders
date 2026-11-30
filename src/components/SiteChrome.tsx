import type { ReactNode } from "react";
import { getBrand } from "@/lib/brand";
import { getContent } from "@/lib/content";
import { priceBookFrom } from "@/lib/money";
import { getRates } from "@/lib/rates";
import { CurrencyProvider } from "./CurrencyProvider";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { WhatsAppFloat } from "./WhatsAppFloat";

// Header, footer and the currency context shared by every public page.
export async function SiteChrome({ children }: { children: ReactNode }) {
  const [content, rates, brand] = await Promise.all([getContent(), getRates(), getBrand()]);
  const { site, currency, projectTypes } = content;
  // The Work and Portfolio sections only show once they have entries, so
  // their links would go nowhere until then.
  const hidden = new Set<string>();
  if (!content.projects.some((p) => !p.example)) hidden.add("/#work");
  if (content.portfolio.length === 0) hidden.add("/#portfolio");
  const nav = { ...content.nav, links: content.nav.links.filter((l) => !hidden.has(l.href)) };

  return (
    <CurrencyProvider rates={rates} book={priceBookFrom(projectTypes)} settings={currency}>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-bead-yellow px-4 py-2 font-semibold text-ink focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Skip to content
      </a>
      <SiteHeader name={site.name} logo={brand.logo} whatsapp={site.contact.whatsapp} nav={nav} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter content={{ ...content, nav }} logo={brand.logoLight} />
      <WhatsAppFloat whatsapp={site.contact.whatsapp} message={nav.greeting} label={nav.floatLabel} />
    </CurrencyProvider>
  );
}
