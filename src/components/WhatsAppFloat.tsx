import { MessageCircle } from "lucide-react";
import { site } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl(`Hi ${site.name}, I'd like to talk about a project.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full bg-bead-green px-4 py-3.5 font-semibold text-white shadow-[0_10px_24px_-8px_rgba(20,20,20,0.45)] transition-colors duration-150 hover:bg-[#0f7a4b] sm:right-6 sm:bottom-6"
    >
      <MessageCircle aria-hidden className="size-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
