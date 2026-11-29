"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { site } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";

// The hero already has two WhatsApp buttons, and a floating one on top of
// it covers the project card. Show it only once the hero is out of view.
// Other pages show it straight away.
export function WhatsAppFloat() {
  const isHome = usePathname() === "/";
  const [heroInView, setHeroInView] = useState(true);
  const visible = !isHome || !heroInView;

  useEffect(() => {
    const hero = isHome ? document.getElementById("top") : null;
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => setHeroInView(entry.isIntersecting), {
      rootMargin: "0px 0px -40% 0px",
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, [isHome]);

  return (
    <a
      href={whatsappUrl(`Hi ${site.name}, I'd like to talk about a project.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      aria-hidden={!visible}
      tabIndex={visible ? undefined : -1}
      className={`fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full bg-bead-green px-4 py-3.5 font-semibold text-white shadow-[0_10px_24px_-8px_rgba(20,20,20,0.45)] transition-[background-color,opacity,translate] duration-200 hover:bg-[#0f7a4b] sm:right-6 sm:bottom-6 ${
        visible ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <MessageCircle aria-hidden className="size-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
