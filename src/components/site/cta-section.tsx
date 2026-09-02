import { Mail, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { WhatsAppIcon } from "./whatsapp-icon";

export function CTASection({
  title = "Potřebujete přijet?",
  text = "Zavolejte, nebo mi napište na WhatsApp. Fotka závady ušetří jednu cestu a většinou vám z ní rovnou řeknu, co bude potřeba.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-ink text-mist">
      <div className="container grid gap-10 border-t border-white/10 py-16 lg:grid-cols-[1fr_auto] lg:items-center lg:py-20">
        <div className="max-w-xl">
          <h2 className="font-display text-3xl font-bold text-white display-tight sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-[1.0625rem] leading-relaxed text-mist-400">{text}</p>
          <a
            href={site.emailHref}
            className="mt-6 inline-flex items-center gap-2 text-sm text-mist-400 hover:text-copper"
          >
            <Mail className="size-4 text-copper" aria-hidden />
            {site.email}
          </a>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <a
            href={site.phoneHref}
            className="inline-flex h-14 items-center justify-center gap-3 bg-copper px-8 font-mono text-sm uppercase tracking-[0.14em] text-ink transition-colors hover:bg-copper-bright"
          >
            <Phone className="size-[18px]" aria-hidden />
            608 671 306
          </a>
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 items-center justify-center gap-3 bg-[#15803D] px-8 font-mono text-sm uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#116932]"
          >
            <WhatsAppIcon className="size-[18px]" />
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
