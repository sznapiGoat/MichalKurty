import { Phone } from "lucide-react";
import { site } from "@/lib/site";
import { WhatsAppIcon } from "./whatsapp-icon";

/**
 * Primary conversion path on mobile: this audience calls straight from search.
 * Always visible, never scrolls away.
 */
export function MobileCallBar() {
  return (
    <>
      <div aria-hidden className="h-[64px] md:hidden" />
      <aside aria-label="Rychlý kontakt" className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-white/10 bg-ink md:hidden">
        <a
          href={site.phoneHref}
          className="flex h-16 items-center justify-center gap-2 bg-copper font-mono text-[13px] uppercase tracking-[0.14em] text-ink"
        >
          <Phone className="size-[18px]" aria-hidden />
          Zavolat
        </a>
        <a
          href={site.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-16 items-center justify-center gap-2 bg-[#15803D] font-mono text-[13px] uppercase tracking-[0.14em] text-white"
        >
          <WhatsAppIcon className="size-[18px]" />
          WhatsApp
        </a>
      </aside>
    </>
  );
}
