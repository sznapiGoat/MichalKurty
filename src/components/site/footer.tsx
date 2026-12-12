import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { nav, site, fullAddress } from "@/lib/site";
import { LogoMark } from "./logo";
import { WhatsAppIcon } from "./whatsapp-icon";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink text-mist">
      <div className="container grid gap-12 py-16 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <LogoMark className="mb-5 size-11 text-copper" />
          <p className="font-display text-2xl font-bold tracking-tight text-white">
            Michal Kurty
          </p>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-copper">
            Vodoinstalatér / topenář / servis kotlů
          </p>
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-mist-400">
            Kvalitně odvedená práce pro mě není cíl, ale výchozí stav. Volejte
            kdykoliv, telefon zvedám já.
          </p>
        </div>

        <div>
          <h2 className="spec-label text-mist-400">Kontakt</h2>
          <ul className="mt-4 space-y-0 text-[15px]">
            <li>
              <a href={site.phoneHref} className="flex min-h-11 items-center gap-3 hover:text-copper">
                <Phone className="size-4 shrink-0 text-copper" aria-hidden />
                {site.phone}
              </a>
            </li>
            <li>
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center gap-3 hover:text-copper"
              >
                <WhatsAppIcon className="size-4 shrink-0 text-copper" />
                WhatsApp
              </a>
            </li>
            <li>
              <a href={site.emailHref} className="flex min-h-11 items-center gap-3 break-all hover:text-copper">
                <Mail className="size-4 shrink-0 text-copper" aria-hidden />
                {site.email}
              </a>
            </li>
            <li className="flex items-start gap-3 text-mist-400">
              <MapPin className="mt-0.5 size-4 shrink-0 text-copper" aria-hidden />
              <span>
                {fullAddress}
                <br />
                IČO {site.ico}
              </span>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="spec-label text-mist-400">Stránky</h2>
          <ul className="mt-4 space-y-0 text-[15px]">
            <li>
              <Link href="/" className="inline-flex min-h-11 items-center text-mist-400 hover:text-copper">
                Úvod
              </Link>
            </li>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 items-center text-mist-400 hover:text-copper">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container flex flex-col gap-2 py-6 font-mono text-[11px] uppercase tracking-[0.14em] text-mist-400 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Michal Kurty, IČO {site.ico}</p>
          <p>Znojmo, Jihomoravský kraj</p>
        </div>
      </div>
    </footer>
  );
}
