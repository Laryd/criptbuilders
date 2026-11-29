import { projectTypes, site, type Faq, type ProjectType } from "@/content/site";

const orgId = `${site.url}/#business`;

export function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": orgId,
    name: site.name,
    url: site.url,
    description: site.description,
    image: `${site.url}/opengraph-image`,
    telephone: site.contact.phone,
    email: site.contact.email,
    priceRange: "KES 15,000 and up",
    currenciesAccepted: "KES",
    paymentAccepted: "M-Pesa, Bank transfer",
    address: {
      "@type": "PostalAddress",
      addressLocality: site.contact.location.split(",")[0].trim(),
      addressCountry: "KE",
    },
    areaServed: { "@type": "Country", name: "Kenya" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Websites, systems and apps",
      itemListElement: projectTypes.map((p) => offer(p)),
    },
  };
}

function offer(p: ProjectType) {
  return {
    "@type": "Offer",
    url: `${site.url}/services/${p.id}`,
    itemOffered: { "@type": "Service", name: p.label },
    priceSpecification: {
      "@type": "PriceSpecification",
      priceCurrency: "KES",
      minPrice: p.fromPrice,
    },
  };
}

export function serviceSchema(p: ProjectType) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: p.label,
    serviceType: p.label,
    description: p.page.intro,
    url: `${site.url}/services/${p.id}`,
    provider: { "@id": orgId, "@type": "ProfessionalService", name: site.name },
    areaServed: { "@type": "Country", name: "Kenya" },
    offers: offer(p),
  };
}

export function faqSchema(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}
