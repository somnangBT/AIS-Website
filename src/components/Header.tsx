"use client";

import { useState } from "react";
import Image from "next/image";
import { SCHOOL } from "@/data/school";
import { CloseIcon, MenuIcon, PhoneIcon, TelegramIcon } from "./icons";

const NAV_LINKS = [
  { href: "#top", label: "ទំព័រដើម" },
  { href: "#about", label: "អំពីសាលា" },
  { href: "#programs", label: "កម្មវិធីសិក្សា" },
  { href: "#schedule", label: "ម៉ោងរៀន" },
  { href: "#gallery", label: "រូបភាព" },
  { href: "#contact", label: "ទំនាក់ទំនង" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-navy-950 shadow-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:h-[72px] sm:px-6">
        <a href="#top" className="flex min-w-0 items-center gap-3">
          <Image
            src="/logo.png"
            alt="AIS logo"
            width={44}
            height={44}
            className="h-11 w-11 shrink-0 rounded-full bg-white p-0.5"
            priority
          />
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-base font-bold text-white sm:text-lg">
              {SCHOOL.nameKm}
            </span>
            <span className="block truncate text-[11px] font-medium tracking-wide text-brand-100 sm:text-xs">
              {SCHOOL.nameEn} ({SCHOOL.shortName})
            </span>
          </span>
        </a>

        <nav className="ml-auto hidden items-center gap-1 xl:flex" aria-label="មាតិកា">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-[15px] font-medium text-white/90 transition hover:bg-white/10 hover:text-gold-500"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 xl:ml-4">
          <a
            href={SCHOOL.telegram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Telegram របស់សាលា"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-500 text-white transition hover:bg-navy-700"
          >
            <TelegramIcon className="h-5 w-5" />
          </a>
          <a
            href={SCHOOL.directorPhoneHref}
            className="hidden h-11 items-center gap-2 rounded-full bg-gold-500 px-4 text-[15px] font-bold text-navy-950 transition hover:bg-gold-600 sm:flex"
          >
            <PhoneIcon className="h-5 w-5" />
            {SCHOOL.directorPhoneDisplay}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "បិទបញ្ជី" : "បើកបញ្ជី"}
            aria-expanded={open}
            className="flex h-11 w-11 items-center justify-center rounded-full text-white transition hover:bg-white/10 xl:hidden"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open ? (
        <nav className="border-t border-white/10 bg-navy-950 px-4 py-3 xl:hidden" aria-label="មាតិកា">
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 text-base font-medium text-white transition hover:bg-white/10"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={SCHOOL.directorPhoneHref}
            className="mt-2 flex h-12 items-center justify-center gap-2 rounded-full bg-gold-500 text-base font-bold text-navy-950"
          >
            <PhoneIcon className="h-5 w-5" />
            ទូរស័ព្ទ៖ {SCHOOL.directorPhoneDisplay}
          </a>
        </nav>
      ) : null}
    </header>
  );
}
