import { site } from "@/lib/site";
import { WhatsAppIcon } from "./whatsapp-icon";

/**
 * Inline tap-to-chat block. Used on service pages where a photo of the fault
 * genuinely changes what happens next.
 */
export function WhatsAppCTA({
  text = "Máte fotku závady? Pošlete ji rovnou, ušetří to jednu cestu.",
}: {
  text?: string;
}) {
  return (
    <div className="flex flex-col gap-5 border border-[#1FA855]/35 bg-[#1FA855]/[0.06] p-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-4">
        <WhatsAppIcon className="mt-0.5 size-6 shrink-0 text-[#116932]" />
        <p className="text-[15px] leading-relaxed text-ink/80">{text}</p>
      </div>
      <a
        href={site.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-12 shrink-0 items-center justify-center gap-2 bg-[#15803D] px-6 font-mono text-[13px] uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#116932]"
      >
        Otevřít WhatsApp
      </a>
    </div>
  );
}
