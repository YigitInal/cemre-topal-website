"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "./Logo";
import { nav } from "@/content/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => !href.startsWith("/#") && pathname.startsWith(href);
  const isHome = pathname === "/";

  return (
    <header className={isHome ? "" : "border-b border-line-soft"}>
      <div className="wrap flex items-center justify-between gap-5 py-[26px]">
        <Link href="/" aria-label="Cemre Topal, Avukat — ana sayfa" className="text-navy">
          <Logo />
        </Link>

        <nav aria-label="Ana menü" className="hidden items-center gap-9 text-[15px] font-medium md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`border-b pb-1 text-navy hover:text-bronze ${
                isActive(item.href) ? "border-champagne" : "border-transparent"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center text-navy md:hidden"
          aria-expanded={open}
          aria-controls="mobil-menu"
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="mobil-menu" aria-label="Mobil menü" className="wrap border-t border-line-soft pb-4 md:hidden">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block border-b border-line py-4 font-serif text-xl font-medium text-navy"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
