import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth";
import { brandAssets, getBrand, type BrandAssetName } from "@/lib/brand";
import { hasDatabase } from "@/lib/mongodb";
import { hasR2 } from "@/lib/r2";
import { AdminShell } from "../AdminShell";
import { BrandUpload } from "./BrandUpload";

export default function BrandPage() {
  return (
    <Suspense fallback={<p className="p-8 text-muted">Loading…</p>}>
      <Brand />
    </Suspense>
  );
}

async function Brand() {
  await requireAdmin();
  const brand = await getBrand();
  const names = Object.keys(brandAssets) as BrandAssetName[];
  const canSave = hasDatabase() && hasR2();

  return (
    <AdminShell active="brand">
      <h1 className="headline text-4xl">Logo and favicon</h1>
      <p className="mt-2 max-w-[44rem] text-lg text-muted">
        PNG or JPEG, up to 900 KB. A transparent PNG looks best. Changes go live straight away.
      </p>
      {!canSave && (
        <p className="mt-4 rounded-[18px] border-2 border-amber bg-white px-5 py-4">
          New images can&rsquo;t be saved until MONGODB_URI and the R2_* variables are set.
        </p>
      )}
      <div className="mt-8 grid gap-5">
        {names.map((name) => (
          <BrandUpload
            key={name}
            name={name}
            title={brandAssets[name].title}
            hint={brandAssets[name].hint}
            current={brand[name]}
            dark={name === "logoLight"}
            canSave={canSave}
          />
        ))}
      </div>
    </AdminShell>
  );
}
