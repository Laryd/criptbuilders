"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { RotateCcw, Upload } from "lucide-react";
import type { BrandImage } from "@/lib/brand";
import { resetBrandAsset, uploadBrandAsset } from "../actions";

function imageSize(file: File) {
  return new Promise<{ width: number; height: number }>((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      resolve({ width: img.naturalWidth, height: img.naturalHeight });
      URL.revokeObjectURL(url);
    };
    img.onerror = () => {
      reject(new Error("unreadable"));
      URL.revokeObjectURL(url);
    };
    img.src = url;
  });
}

export function BrandUpload({
  name,
  title,
  hint,
  current,
  dark,
  canSave,
}: {
  name: string;
  title: string;
  hint: string;
  current: BrandImage;
  dark: boolean;
  canSave: boolean;
}) {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [status, setStatus] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [pending, startTransition] = useTransition();

  // Revoke the last preview URL when the component goes away.
  const previewRef = useRef<string | null>(null);
  useEffect(() => () => {
    if (previewRef.current) URL.revokeObjectURL(previewRef.current);
  }, []);

  function choose(next: File | null) {
    if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    previewRef.current = next ? URL.createObjectURL(next) : null;
    setFile(next);
    setPreview(previewRef.current);
  }

  function clear() {
    choose(null);
    if (input.current) input.current.value = "";
  }

  function upload() {
    if (!file) return;
    startTransition(async () => {
      let size;
      try {
        size = await imageSize(file);
      } catch {
        setStatus({ kind: "error", text: "That file isn't an image the browser can read." });
        return;
      }
      const data = new FormData();
      data.set("file", file);
      data.set("width", String(size.width));
      data.set("height", String(size.height));
      const res = await uploadBrandAsset(name, data);
      if (res.ok) {
        clear();
        setStatus({ kind: "ok", text: "Uploaded. The site now uses this image." });
        router.refresh();
      } else {
        setStatus({ kind: "error", text: res.error });
      }
    });
  }

  function reset() {
    startTransition(async () => {
      const res = await resetBrandAsset(name);
      if (res.ok) {
        setStatus({ kind: "ok", text: "Back to the built-in image." });
        router.refresh();
      } else {
        setStatus({ kind: "error", text: res.error });
      }
    });
  }

  const inputId = `upload-${name}`;

  return (
    <section aria-labelledby={`${inputId}-title`} className="grid gap-5 rounded-[24px] bg-white p-5 sm:grid-cols-[1fr_16rem] sm:p-7">
      <div>
        <h2 id={`${inputId}-title`} className="text-xl font-bold">
          {title}
          <span
            className={`ml-2 rounded-full px-2.5 py-0.5 align-middle text-xs font-semibold ${
              current.custom ? "bg-bead-green/15 text-[#0f7a4b]" : "bg-mist text-muted"
            }`}
          >
            {current.custom ? "Uploaded" : "Built-in"}
          </span>
        </h2>
        <p className="mt-1 text-muted">{hint}</p>

        <label htmlFor={inputId} className="mt-5 block font-semibold">
          New image
        </label>
        <input
          ref={input}
          id={inputId}
          type="file"
          accept="image/png,image/jpeg"
          disabled={!canSave || pending}
          onChange={(e) => {
            setStatus(null);
            choose(e.target.files?.[0] ?? null);
          }}
          className="mt-1.5 block w-full text-sm file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-mist file:px-4 file:py-2 file:font-semibold"
        />

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={upload}
            disabled={!file || pending || !canSave}
            className="inline-flex items-center gap-2 rounded-full bg-bead-red px-5 py-2.5 font-semibold text-white transition-colors hover:bg-bead-red-deep disabled:opacity-50"
          >
            <Upload aria-hidden className="size-4" />
            {pending ? "Saving…" : "Upload"}
          </button>
          {file && (
            <button type="button" onClick={clear} className="rounded-full px-4 py-2.5 font-semibold hover:bg-mist">
              Cancel
            </button>
          )}
          {current.custom && canSave && !file && (
            <button
              type="button"
              onClick={reset}
              disabled={pending}
              className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-semibold text-muted hover:bg-mist hover:text-ink"
            >
              <RotateCcw aria-hidden className="size-4" /> Use the built-in image
            </button>
          )}
        </div>
        <p aria-live="polite" className={`mt-2 text-sm font-medium ${status?.kind === "error" ? "text-[#b42318]" : "text-muted"}`}>
          {status?.text}
        </p>
      </div>

      <figure className={`grid place-items-center rounded-[18px] p-5 ${dark ? "bg-ink" : "bg-mist"}`}>
        {/* eslint-disable-next-line @next/next/no-img-element -- local preview of an uploaded file */}
        <img
          src={preview ?? current.src}
          alt={`${preview ? "New" : "Current"} ${title.toLowerCase()}`}
          className="max-h-24 w-auto max-w-full"
        />
        <figcaption className={`mt-2 text-xs ${dark ? "text-night-text" : "text-muted"}`}>
          {preview ? "New, not saved yet" : "Current"}
        </figcaption>
      </figure>
    </section>
  );
}
