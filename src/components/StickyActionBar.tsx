import { Phone, MessageCircle, CalendarCheck, Navigation } from "lucide-react";
import { RESTAURANT_INFO } from "@/data/restaurant";
import { buildSafeWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

export function StickyActionBar({ hidden = false }: { hidden?: boolean }) {
  if (hidden) return null;

  return (
    <nav
      aria-label="Bottom action bar"
      className="fixed bottom-0 left-0 right-0 z-30 rounded-t-[24px] border-t border-[#E5AA42]/35 bg-[#0E0A07]/96 backdrop-blur-md px-3 pt-2.5 pb-[max(0.65rem,env(safe-area-inset-bottom))] shadow-[0_-10px_30px_rgba(0,0,0,0.75)] sm:hidden"
    >
      <div className="grid grid-cols-4 divide-x divide-[#E5AA42]/20 text-[11px] font-semibold text-[#FAF3E3]">
        <a
          href={RESTAURANT_INFO.phoneHref}
          onClick={() => trackEvent("sticky_bar_click", { action: "call" })}
          className="flex h-12 flex-col items-center justify-center gap-1"
        >
          <Phone className="h-4 w-4 text-[#F0C465]" aria-hidden="true" />
          <span>Call</span>
        </a>
        <a
          href={buildSafeWhatsAppUrl(
            "Namaste! I would like to make a reservation or order at Shripati Dwarkadhish."
          )}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("sticky_bar_click", { action: "whatsapp" })}
          className="flex h-12 flex-col items-center justify-center gap-1"
        >
          <MessageCircle className="h-4 w-4 text-[#F0C465]" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <a
          href="#book"
          onClick={() => trackEvent("sticky_bar_click", { action: "book" })}
          className="flex h-12 flex-col items-center justify-center gap-1"
        >
          <CalendarCheck className="h-4 w-4 text-[#F0C465]" aria-hidden="true" />
          <span>Reserve</span>
        </a>
        <a
          href="https://maps.google.com/?q=Shripati+Dwarkadhish+Opposite+Agra+Fort+Rakabganj+Agra"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("sticky_bar_click", { action: "directions" })}
          className="flex h-12 flex-col items-center justify-center gap-1"
        >
          <Navigation className="h-4 w-4 text-[#F0C465]" aria-hidden="true" />
          <span>Directions</span>
        </a>
      </div>
    </nav>
  );
}
