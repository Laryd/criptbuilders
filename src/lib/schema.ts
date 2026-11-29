import { kesText, type Content, type Faq, type ProjectType } from "@/content/site";

const orgId = (url: string) => `${url}/#business`;

export function businessSchema({ site, projectTypes, payments, currency }: Content) {
  const minPrice = Math.min(...projectTypes.map((p) => p.fromPrice));
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": orgId(site.url),
    name: site.name,
    url: site.url,
    description: site.description,
    image: `${site.url}/opengraph-image`,
    telephone: site.contact.phone,
    email: site.contact.email,
    priceRange: Number.isFinite(minPrice) ? `KES ${minPrice.toLocaleString("en-KE")} and up` : undefined,
    currenciesAccepted: Array.from(new Set(["KES", ...currency.offered])).join(", "),
    paymentAccepted: payments.methods.map((m) => m.name).join(", "),
    address: {
      "@type": "PostalAddress",
      addressLocality: site.contact.location.split(",")[0].trim(),
      addressCountry: "KE",
    },
    areaServed: { "@type": "Country", name: "Kenya" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Websites, systems and apps",
      itemListElement: projectTypes.map((p) => offer(site.url, p)),
    },
  };
}

function offer(url: string, p: ProjectType) {
  return {
    "@type": "Offer",
    url: `${url}/services/${p.id}`,
    itemOffered: { "@type": "Service", name: p.label },
    priceSpecification: [
      { "@type": "PriceSpecification", priceCurrency: "KES", minPrice: p.fromPrice },
      ...p.localPrices
        .filter((l) => l.amount > 0)
        .map((l) => ({ "@type": "PriceSpecification", priceCurrency: l.currency.toUpperCase(), minPrice: l.amount })),
    ],
  };
}

export function serviceSchema(site: Content["site"], p: ProjectType) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: p.label,
    serviceType: p.label,
    description: p.page.intro,
    url: `${site.url}/services/${p.id}`,
    provider: { "@id": orgId(site.url), "@type": "ProfessionalService", name: site.name },
    areaServed: { "@type": "Country", name: "Kenya" },
    offers: offer(site.url, p),
  };
}

export function faqSchema(items: Faq[], types: ProjectType[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: kesText(f.q, types),
      acceptedAnswer: { "@type": "Answer", text: kesText(f.a, types) },
    })),
  };
}

export function breadcrumbSchema(url: string, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${url}${item.path}`,
    })),
  };
}
