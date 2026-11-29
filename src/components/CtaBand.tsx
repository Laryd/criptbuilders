import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { container } from "@/lib/ui";
import { WhatsAppLink } from "./Money";

// The closing red band on inner pages: one sentence, two ways to start.
export function CtaBand({
  title,
  body,
  message,
  whatsapp,
  ctaLabel = "WhatsApp us",
  quoteLabel = "Request a quote",
}: {
  title: string;
  body: string;
  message: string;
  whatsapp: string;
  ctaLabel?: string;
  quoteLabel?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="pb-20 lg:pb-28">
      <div className={container}>
        <div className="on-dark rounded-[28px] bg-bead-red px-6 py-12 text-white sm:px-10 lg:px-14 lg:py-16">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 id="cta-title" className="headline text-[clamp(2.1rem,4.2vw,3.4rem)]">
                {title}
              </h2>
              <p className="mt-4 max-w-[34rem] text-lg leading-relaxed">{body}</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <WhatsAppLink
                number={whatsapp}
                message={message}
                className="inline-flex items-center gap-2 rounded-full bg-bead-yellow px-7 py-3.5 font-semibold text-ink transition-colors duration-150 hover:bg-white"
              >
                <MessageCircle aria-hidden className="size-5" />
                {ctaLabel}
              </WhatsAppLink>
              <Link
                href="/#contact"
                className="inline-flex items-center rounded-full border-2 border-white px-7 py-3 font-semibold transition-colors duration-150 hover:bg-white hover:text-bead-red"
              >
                {quoteLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
