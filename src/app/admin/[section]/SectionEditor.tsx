"use client";

import { useEffect, useState, useTransition } from "react";
import { ArrowDown, ArrowUp, Copy, Plus, RotateCcw, Save, Trash2, Upload } from "lucide-react";
import { itemTemplates } from "@/content/site";
import { itemTemplateFor } from "@/lib/conform";
import { resetSection, saveSection, uploadMedia } from "../actions";
import { prepareImage } from "../image";

type Json = string | number | boolean | Json[] | { [key: string]: Json };
type Obj = { [key: string]: Json };

const LONG_KEYS = new Set(["intro", "body", "a", "summary", "challenge", "approach", "outcome", "description", "note", "exampleNotice", "ctaBody"]);

// Extra guidance for fields whose meaning isn't obvious from the name.
const HINTS: Record<string, string> = {
  fromPrice: "Starting price in KES. Visitors elsewhere see it converted, unless a local price below matches them.",
  localPrices: "Fixed prices for other places, used instead of converting the KES price.",
  countries: "2-letter country codes, e.g. US, CA. Leave empty to use this price everywhere that uses the currency.",
  currency: "3-letter currency code, e.g. USD, EUR, UGX.",
  whatsapp: "International format, digits only, e.g. 254712345678.",
  id: "Used in the page address (/services/<id>). Lowercase words joined by dashes.",
  slug: "Used in the page address (/work/<slug>). Lowercase words joined by dashes.",
  serviceId: "The id of the related service.",
  pages: "Ids of the related service pages.",
  example: "Example entries are labelled and hidden from search engines. Untick once this is a real project.",
  offered: "Currencies in the picker. The visitor's local currency is added automatically.",
  fallback: "Shown when a visitor's location has no matching currency.",
  href: "A page address such as /#contact or /services/online-shop.",
  url: "The full web address of the site, e.g. https://criptbuilders.co.ke.",
  min: "In KES. 0 means no lower limit.",
  max: "In KES. 0 means no upper limit.",
  images: "Screenshots. Upload them, or use an address like /work/school-1.png. The first one is the cover.",
  image: "Upload a screenshot, or paste an image address.",
  category: "Groups samples under filter buttons, e.g. Website, School system, Mobile app.",
  link: "Live demo or site, starting with https://. Leave empty if there isn't one.",
};

// Text fields that hold an image address get an upload button.
const IMAGE_KEYS = new Set(["image", "src", "photo"]);
const MEDIA_MAX_BYTES = 900 * 1024;

type Uploaded = { url: string; width: number; height: number };

function ImageField({
  id,
  label,
  hint,
  value,
  onChange,
  onUpload,
}: {
  id: string;
  label: string;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
  onUpload: (img: Uploaded) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function upload(file: File) {
    setBusy(true);
    setError(null);
    try {
      let prepared;
      try {
        prepared = await prepareImage(file, MEDIA_MAX_BYTES);
      } catch (err) {
        setError(
          err instanceof Error && err.message === "too-big"
            ? "That image is too large even after resizing. Try a smaller one."
            : "That file isn't an image the browser can read.",
        );
        return;
      }
      const data = new FormData();
      data.set("file", prepared.blob, file.name);
      data.set("width", String(prepared.width));
      data.set("height", String(prepared.height));
      const res = await uploadMedia(data);
      if (res.ok) onUpload(res);
      else setError(res.error);
    } catch {
      setError("The upload didn't go through. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      <div className="flex min-w-0 flex-wrap items-center gap-2">
        {value && (
          // eslint-disable-next-line @next/next/no-img-element -- preview of the chosen image
          <img src={value} alt="" className="size-12 shrink-0 rounded-lg bg-mist object-cover" />
        )}
        <input id={id} value={value} onChange={(e) => onChange(e.target.value)} className={`${input} min-w-0 flex-1 basis-48`} />
        <label
          className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border-2 border-ink/15 px-4 py-2 text-sm font-semibold hover:border-ink ${
            busy ? "pointer-events-none opacity-50" : ""
          }`}
        >
          <Upload aria-hidden className="size-4" />
          {busy ? "Uploading…" : "Upload"}
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            disabled={busy}
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (file) void upload(file);
            }}
          />
        </label>
      </div>
      {error ? (
        <p role="alert" className="text-sm font-medium text-[#b42318]">
          {error}
        </p>
      ) : (
        hint && <p className="text-sm text-muted">{hint}</p>
      )}
    </div>
  );
}

function humanize(key: string) {
  const words = key.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[_-]/g, " ").toLowerCase();
  const special: Record<string, string> = { a: "answer", q: "question", cta: "button" };
  const text = words
    .split(" ")
    .map((w) => special[w] ?? w)
    .join(" ");
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function blank(template: unknown): Json {
  if (typeof template === "string") return "";
  if (typeof template === "number") return 0;
  if (typeof template === "boolean") return false;
  if (Array.isArray(template)) return [];
  if (template && typeof template === "object")
    return Object.fromEntries(Object.entries(template).map(([k, v]) => [k, blank(v)]));
  return "";
}

function pattern(path: (string | number)[]) {
  return path.map((p) => (typeof p === "number" ? "*" : p)).join(".");
}

function itemTitle(item: Json, index: number) {
  if (item && typeof item === "object" && !Array.isArray(item)) {
    for (const k of ["label", "title", "name", "q", "slug", "href"]) {
      const v = item[k];
      if (typeof v === "string" && v.trim()) return v;
    }
    if (typeof item.currency === "string" && typeof item.amount === "number")
      return `${item.currency} ${item.amount.toLocaleString("en")}${item.countries ? ` (${item.countries})` : ""}`;
    if (typeof item.min === "number" && typeof item.max === "number")
      return `${item.min.toLocaleString("en")} to ${item.max ? item.max.toLocaleString("en") : "no limit"}`;
  }
  return `Item ${index + 1}`;
}

const input =
  "w-full rounded-xl border-2 border-ink/10 bg-white px-3.5 py-2.5 text-[0.98rem] focus:border-bead-blue focus:outline-none";
const iconBtn =
  "grid size-8 shrink-0 place-items-center rounded-full text-ink/70 transition-colors hover:bg-mist hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent";

function Field({
  name,
  value,
  template,
  path,
  onChange,
  onImage,
}: {
  name: string;
  value: Json;
  template: unknown;
  path: (string | number)[];
  onChange: (v: Json) => void;
  onImage?: (img: Uploaded) => void;
}) {
  const id = `f-${path.join("-")}`;
  const label = humanize(name);
  const hint = HINTS[name];

  if (typeof template === "boolean") {
    return (
      <div>
        <label className="flex items-center gap-3 font-semibold">
          <input type="checkbox" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} className="size-5 accent-ink" />
          {label}
        </label>
        {hint && <p className="mt-1 ml-8 text-sm text-muted">{hint}</p>}
      </div>
    );
  }

  if (typeof template === "number") {
    return (
      <div className="grid gap-1.5">
        <label htmlFor={id} className="font-semibold">
          {label}
        </label>
        <input
          id={id}
          type="number"
          inputMode="decimal"
          value={Number.isFinite(value) ? (value as number) : 0}
          onChange={(e) => onChange(e.target.value === "" ? 0 : Number(e.target.value))}
          className={`${input} max-w-[14rem]`}
        />
        {hint && <p className="text-sm text-muted">{hint}</p>}
      </div>
    );
  }

  if (typeof template === "string" && IMAGE_KEYS.has(name)) {
    return (
      <ImageField
        id={id}
        label={label}
        hint={hint}
        value={String(value)}
        onChange={onChange}
        onUpload={(img) => (onImage ? onImage(img) : onChange(img.url))}
      />
    );
  }

  if (typeof template === "string") {
    const long = LONG_KEYS.has(name) || (typeof template === "string" && template.length > 90) || String(value).length > 90;
    return (
      <div className="grid gap-1.5">
        <label htmlFor={id} className="font-semibold">
          {label}
        </label>
        {long ? (
          <textarea id={id} rows={3} value={String(value)} onChange={(e) => onChange(e.target.value)} className={input} />
        ) : (
          <input id={id} value={String(value)} onChange={(e) => onChange(e.target.value)} className={input} />
        )}
        {hint && <p className="text-sm text-muted">{hint}</p>}
      </div>
    );
  }

  if (Array.isArray(template)) {
    return <ListField name={name} value={value as Json[]} template={template} path={path} onChange={onChange} />;
  }

  if (template && typeof template === "object") {
    return (
      <fieldset className="grid min-w-0 gap-4 rounded-[18px] border-2 border-ink/10 p-3 sm:p-5">
        <legend className="px-1.5 text-lg font-bold">{label}</legend>
        <ObjectFields value={value as Obj} template={template as Obj} path={path} onChange={onChange} />
      </fieldset>
    );
  }

  return null;
}

function ObjectFields({
  value,
  template,
  path,
  onChange,
}: {
  value: Obj;
  template: Obj;
  path: (string | number)[];
  onChange: (v: Json) => void;
}) {
  return (
    <>
      {Object.keys(template).map((key) => (
        <Field
          key={key}
          name={key}
          value={value[key] ?? blank(template[key])}
          template={template[key]}
          path={[...path, key]}
          onChange={(v) => onChange({ ...value, [key]: v })}
          // An upload also fills in the image's width and height when the item has them.
          onImage={(img) =>
            onChange({
              ...value,
              [key]: img.url,
              ...(typeof template.width === "number" && typeof template.height === "number"
                ? { width: img.width, height: img.height }
                : {}),
            })
          }
        />
      ))}
    </>
  );
}

function ListField({
  name,
  value,
  template,
  path,
  onChange,
}: {
  name: string;
  value: Json[];
  template: unknown[];
  path: (string | number)[];
  onChange: (v: Json) => void;
}) {
  const itemTemplate = itemTemplateFor(pattern(path), template) ?? "";
  const simple = typeof itemTemplate !== "object";
  const hint = HINTS[name];

  const move = (from: number, to: number) => {
    const next = [...value];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    onChange(next);
  };
  const update = (i: number, v: Json) => onChange(value.map((item, j) => (j === i ? v : item)));
  const remove = (i: number) => onChange(value.filter((_, j) => j !== i));
  const duplicate = (i: number) => onChange([...value.slice(0, i + 1), structuredClone(value[i]), ...value.slice(i + 1)]);

  const controls = (i: number) => (
    <div className="ml-auto flex shrink-0 items-center">
      <button type="button" className={iconBtn} onClick={() => move(i, i - 1)} disabled={i === 0} aria-label="Move up">
        <ArrowUp className="size-4" />
      </button>
      <button type="button" className={iconBtn} onClick={() => move(i, i + 1)} disabled={i === value.length - 1} aria-label="Move down">
        <ArrowDown className="size-4" />
      </button>
      {!simple && (
        <button type="button" className={iconBtn} onClick={() => duplicate(i)} aria-label="Duplicate">
          <Copy className="size-4" />
        </button>
      )}
      <button type="button" className={`${iconBtn} hover:text-[#b42318]`} onClick={() => remove(i)} aria-label="Remove">
        <Trash2 className="size-4" />
      </button>
    </div>
  );

  return (
    <div className="grid min-w-0 gap-2">
      <p className="font-semibold">
        {humanize(name)} <span className="font-normal text-muted">({value.length})</span>
      </p>
      {hint && <p className="-mt-1 text-sm text-muted">{hint}</p>}
      <ul className="grid gap-2">
        {value.map((item, i) =>
          simple ? (
            <li key={i} className="flex min-w-0 items-center gap-1">
              {typeof itemTemplate === "number" ? (
                <input
                  type="number"
                  aria-label={`${humanize(name)} ${i + 1}`}
                  value={item as number}
                  onChange={(e) => update(i, Number(e.target.value))}
                  className={input}
                />
              ) : (
                <input
                  aria-label={`${humanize(name)} ${i + 1}`}
                  value={String(item)}
                  onChange={(e) => update(i, e.target.value)}
                  className={input}
                />
              )}
              {controls(i)}
            </li>
          ) : (
            <li key={i} className="min-w-0">
              <details className="group rounded-[18px] border-2 border-ink/10 bg-white" open={value.length <= 2}>
                <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-x-2 py-1.5 pr-1 pl-3 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-[8rem] flex-1 truncate font-semibold">{itemTitle(item, i)}</span>
                  {controls(i)}
                </summary>
                <div className="grid min-w-0 gap-4 border-t border-ink/10 p-3 sm:p-5">
                  <ObjectFields value={item as Obj} template={itemTemplate as Obj} path={[...path, i]} onChange={(v) => update(i, v)} />
                </div>
              </details>
            </li>
          ),
        )}
      </ul>
      <button
        type="button"
        onClick={() =>
          // Explicit templates carry useful starting values (e.g. USD); copied items are emptied.
          onChange([...value, pattern(path) in itemTemplates ? (structuredClone(itemTemplate) as Json) : blank(itemTemplate)])
        }
        className="inline-flex items-center gap-1.5 justify-self-start rounded-full border-2 border-dashed border-ink/25 px-4 py-2 text-sm font-semibold hover:border-ink"
      >
        <Plus aria-hidden className="size-4" /> Add
      </button>
    </div>
  );
}

export function SectionEditor({
  sectionKey,
  title,
  hint,
  initial,
  defaults,
  saved: initiallySaved,
  canSave,
  loadError,
}: {
  sectionKey: string;
  title: string;
  hint: string;
  initial: unknown;
  defaults: unknown;
  saved: boolean;
  canSave: boolean;
  loadError: string | null;
}) {
  const [value, setValue] = useState<Json>(initial as Json);
  const [lastSaved, setLastSaved] = useState(() => JSON.stringify(initial));
  const [saved, setSaved] = useState(initiallySaved);
  const [status, setStatus] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [pending, startTransition] = useTransition();
  const dirty = JSON.stringify(value) !== lastSaved;

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function save() {
    startTransition(async () => {
      const res = await saveSection(sectionKey, JSON.stringify(value));
      if (res.ok) {
        setLastSaved(JSON.stringify(value));
        setSaved(true);
        setStatus({ kind: "ok", text: "Saved. The site now shows these changes." });
      } else {
        setStatus({ kind: "error", text: res.error });
      }
    });
  }

  function reset() {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    setConfirmReset(false);
    startTransition(async () => {
      const res = await resetSection(sectionKey);
      if (res.ok) {
        setValue(defaults as Json);
        setLastSaved(JSON.stringify(defaults));
        setSaved(false);
        setStatus({ kind: "ok", text: "Restored the built-in content." });
      } else {
        setStatus({ kind: "error", text: res.error });
      }
    });
  }

  const isList = Array.isArray(defaults);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        save();
      }}
      className="pb-28"
    >
      <h1 className="headline text-4xl">{title}</h1>
      <p className="mt-2 max-w-[44rem] text-lg text-muted">{hint}</p>
      {loadError && (
        <p role="alert" className="mt-4 rounded-[18px] border-2 border-bead-orange bg-white px-5 py-4">
          {loadError}
        </p>
      )}
      {!canSave && (
        <p className="mt-4 rounded-[18px] border-2 border-bead-orange bg-white px-5 py-4">
          MONGODB_URI isn&rsquo;t set, so changes can&rsquo;t be saved yet.
        </p>
      )}

      <div className="mt-8 grid min-w-0 gap-5 rounded-[24px] bg-white p-3 sm:p-7">
        {isList ? (
          <ListField name={sectionKey} value={value as Json[]} template={defaults as unknown[]} path={[sectionKey]} onChange={setValue} />
        ) : typeof defaults === "object" && defaults ? (
          <ObjectFields value={value as Obj} template={defaults as Obj} path={[sectionKey]} onChange={setValue} />
        ) : null}
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-ink/10 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6 lg:px-8 lg:pl-[calc(16rem+4rem)]">
          <button
            type="submit"
            disabled={!dirty || pending || !canSave}
            className="inline-flex items-center gap-2 rounded-full bg-bead-red px-6 py-2.5 font-semibold text-white transition-colors hover:bg-bead-red-deep disabled:opacity-50"
          >
            <Save aria-hidden className="size-4" />
            {pending ? "Saving…" : "Save changes"}
          </button>
          {dirty && (
            <button
              type="button"
              onClick={() => {
                setValue(JSON.parse(lastSaved));
                setStatus(null);
              }}
              className="rounded-full px-4 py-2.5 font-semibold hover:bg-mist"
            >
              Discard
            </button>
          )}
          {saved && canSave && (
            <button
              type="button"
              onClick={reset}
              onBlur={() => setConfirmReset(false)}
              disabled={pending}
              className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-semibold text-muted hover:bg-mist hover:text-ink"
            >
              <RotateCcw aria-hidden className="size-4" />
              {confirmReset ? "Click again to restore defaults" : "Restore defaults"}
            </button>
          )}
          <p aria-live="polite" className={`text-sm font-medium ${status?.kind === "error" ? "text-[#b42318]" : "text-muted"}`}>
            {status?.text ?? (dirty ? "Unsaved changes" : "")}
          </p>
        </div>
      </div>
    </form>
  );
}
