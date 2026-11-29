import { Plus } from "lucide-react";
import type { Faq } from "@/content/site";
import { MoneyText } from "./Money";

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="grid gap-3">
      {items.map((f) => (
        <details key={f.q} className="group rounded-[20px] bg-mist px-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
            <MoneyText text={f.q} />
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white transition-transform duration-200 group-open:rotate-45">
              <Plus aria-hidden className="size-4" />
            </span>
          </summary>
          <p className="max-w-[44rem] pb-6 text-lg leading-relaxed text-muted"><MoneyText text={f.a} />
          </p>
        </details>
      ))}
    </div>
  );
}
