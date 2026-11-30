import type { Content, SectionKey } from "@/content/site";

const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const currencyCode = /^[A-Z]{3}$/;

function duplicates(values: string[]) {
  return values.filter((v, i) => values.indexOf(v) !== i);
}

// Rules beyond field types that keep the site working: valid URLs, unique
// ids for pages, and real-looking currency codes. Returns an error message,
// or null when the section is fine.
export function validateSection<K extends SectionKey>(key: K, value: Content[K]): string | null {
  switch (key) {
    case "site": {
      const site = value as Content["site"];
      try {
        const url = new URL(site.url);
        if (!/^https?:$/.test(url.protocol)) return "Web address must start with https://";
      } catch {
        return "Web address must be a full URL, like https://example.com";
      }
      if (!/^\d{7,15}$/.test(site.contact.whatsapp)) return "WhatsApp number must be digits only, in international format (e.g. 254712345678)";
      if (!site.name.trim()) return "Business name can't be empty";
      return null;
    }
    case "projectTypes": {
      const types = value as Content["projectTypes"];
      if (types.length === 0) return "Add at least one service";
      for (const t of types) {
        if (!slug.test(t.id)) return `Service id "${t.id}" must be lowercase words joined by dashes, like "online-shop"`;
        if (t.fromPrice < 0) return `${t.label}: price can't be negative`;
        for (const lp of t.localPrices) {
          if (!currencyCode.test(lp.currency)) return `${t.label}: "${lp.currency}" isn't a 3-letter currency code like USD`;
          if (lp.amount < 0) return `${t.label}: local price can't be negative`;
          if (lp.countries && !/^[A-Za-z]{2}(?:[\s,]+[A-Za-z]{2})*$/.test(lp.countries.trim()))
            return `${t.label}: countries must be 2-letter codes separated by commas, like "US, CA"`;
        }
      }
      const dup = duplicates(types.map((t) => t.id));
      return dup.length ? `Two services share the id "${dup[0]}"` : null;
    }
    case "projects": {
      const projects = value as Content["projects"];
      for (const p of projects) {
        if (!slug.test(p.slug)) return `Project slug "${p.slug}" must be lowercase words joined by dashes`;
        if (p.link && !/^https?:\/\//.test(p.link)) return `${p.name}: live site link must start with https://`;
        for (const img of p.images) {
          if (!img.src) return `${p.name}: every image needs a source`;
          if (img.width <= 0 || img.height <= 0) return `${p.name}: image width and height must be above 0`;
        }
      }
      const dup = duplicates(projects.map((p) => p.slug));
      return dup.length ? `Two projects share the slug "${dup[0]}"` : null;
    }
    case "portfolio": {
      const items = value as Content["portfolio"];
      for (const [i, item] of items.entries()) {
        const name = item.title.trim() || `Item ${i + 1}`;
        if (!item.title.trim()) return `${name}: add a title`;
        if (item.link && !/^https?:\/\//.test(item.link)) return `${name}: link must start with https://`;
        if (item.image && !/^(\/|https?:\/\/)/.test(item.image)) return `${name}: image must be uploaded, or an address starting with / or https://`;
      }
      return null;
    }
    case "currency": {
      const c = value as Content["currency"];
      const bad = [...c.offered, c.fallback].find((code) => !currencyCode.test(code));
      return bad !== undefined ? `"${bad}" isn't a 3-letter currency code like USD` : null;
    }
    case "budgets": {
      const b = value as Content["budgets"];
      const bad = b.find((r) => r.min < 0 || r.max < 0 || (r.max > 0 && r.min >= r.max));
      return bad ? "Each budget needs a minimum below its maximum (0 means no limit)" : null;
    }
    default:
      return null;
  }
}
