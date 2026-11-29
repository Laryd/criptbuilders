import { itemTemplates } from "@/content/site";

export class ConformError extends Error {}

// The template for a list's items: an explicit one from itemTemplates, or
// else the first default item.
export function itemTemplateFor(path: string, list: unknown[]): unknown {
  if (path in itemTemplates) return itemTemplates[path];
  return list[0];
}

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

// Checks `value` against the shape of `template` (a default section) and
// returns a clean copy: unknown keys are dropped and missing keys are filled
// from the template. Throws ConformError when a field has the wrong type.
export function conform<T>(value: unknown, template: T, path = ""): T {
  const where = path || "section";

  if (typeof template === "string") {
    if (typeof value !== "string") throw new ConformError(`${where} must be text`);
    return value as T;
  }
  if (typeof template === "number") {
    const n = typeof value === "string" && value.trim() !== "" ? Number(value) : value;
    if (typeof n !== "number" || !Number.isFinite(n)) throw new ConformError(`${where} must be a number`);
    return n as T;
  }
  if (typeof template === "boolean") {
    if (typeof value !== "boolean") throw new ConformError(`${where} must be yes or no`);
    return value as T;
  }
  if (Array.isArray(template)) {
    if (!Array.isArray(value)) throw new ConformError(`${where} must be a list`);
    const itemTemplate = itemTemplateFor(path.replace(/\.\d+(?=\.|$)/g, ".*"), template);
    if (itemTemplate === undefined) {
      if (value.length) throw new ConformError(`${where} can't have items`);
      return [] as T;
    }
    return value.map((item, i) => conform(item, itemTemplate, path ? `${path}.${i}` : String(i))) as T;
  }
  if (isPlainObject(template)) {
    if (!isPlainObject(value)) throw new ConformError(`${where} must be a group of fields`);
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(template)) {
      out[key] = key in value ? conform(value[key], template[key], path ? `${path}.${key}` : key) : template[key];
    }
    return out as T;
  }
  return template;
}
