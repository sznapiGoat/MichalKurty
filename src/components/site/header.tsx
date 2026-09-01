"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { nav, site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "./whatsapp-icon";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/95 supports-[backdrop-filter]:bg-ink/80 supports-[backdrop-filter]:backdrop-blur-md">
        <div className="container flex h-[72px] items-center justify-between gap-6">
          <Link href="/" className="group flex items-center gap-3" aria-label="Michal Kurty, úvodní strana">
            <span
              aria-hidden
              className="flex size-9 items-center justify-center border border-copper/50 font-mono text-[13px] text-copper transition-colors group-hover:bg-copper group-hover:text-ink"
            >
              MK
            </span>
            <span className="leading-none">
              <span className="block font-display text-[15px] font-bold tracking-tight text-white">
                Michal Kurty
              </span>
              <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.18em] text-mist-400">
                Voda / topení / kotle
              </span>
            </span>
          </Link>

          <nav aria-label="Hlavní navigace" className="hidden xl:block">
            <ul className="flex items-center gap-7">
              {nav.map((item) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative py-2 text-[14px] transition-colors",
                        active ? "text-white" : "text-mist-400 hover:text-white"
                      )}
                    >
                      {item.label}
                      {active && (
                        <span
                          aria-hidden
                          className="absolute -bottom-0.5 left-0 h-px w-full bg-copper"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Napsat na WhatsApp"
              className="flex size-11 items-center justify-center border border-white/15 text-mist transition-colors hover:border-[#1FA855] hover:text-[#1FA855]"
            >
              <WhatsAppIcon className="size-[19px]" />
            </a>
            <a
              href={site.phoneHref}
              className="flex h-11 items-center gap-2 bg-copper px-4 font-mono text-[13px] text-ink transition-colors hover:bg-copper-bright"
            >
              <Phone className="size-4" aria-hidden />
              <span className="hidden sm:inline">608 671 306</span>
              <span className="sr-only sm:hidden">Zavolat {site.phone}</span>
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobilni-menu"
              className="flex size-11 items-center justify-center border border-white/15 text-mist transition-colors hover:border-white/40 hover:text-white xl:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
              <span className="sr-only">{open ? "Zavřít menu" : "Otevřít menu"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Rendered outside the blurred header so the panel covers the viewport. */}
      <div
        id="mobilni-menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto bg-ink xl:hidden"
      >
        <nav aria-label="Mobilní navigace" className="container py-6">
          <ul className="divide-y divide-white/10">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex items-center justify-between py-4 font-display text-2xl font-semibold tracking-tight text-white"
                >
                  {item.label}
                  <span aria-hidden className="font-mono text-xs text-copper">
                    /
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3">
            <a
              href={site.phoneHref}
              className="flex h-14 items-center justify-center gap-2 bg-copper font-mono text-sm uppercase tracking-[0.14em] text-ink"
            >
              <Phone className="size-4" aria-hidden /> Zavolat
            </a>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-14 items-center justify-center gap-2 bg-[#1FA855] font-mono text-sm uppercase tracking-[0.14em] text-white"
            >
              <WhatsAppIcon className="size-[18px]" /> WhatsApp
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
