"use client";

import { useState } from "react";
import Image from "next/image";
import { SCHOOL } from "@/data/school";
import { CloseIcon, FacebookIcon, MenuIcon, PhoneIcon, TelegramIcon } from "./icons";

const NAV_LINKS = [
  { href: "#top", label: "ទំព័រដើម" },
  { href: "#about", label: "អំពីសាលា" },
  { href: "#programs", label: "កម្មវិធីសិក្សា" },
  { href: "#schedule", label: "ម៉ោងរៀន" },
  { href: "#gallery", label: "រូបភាព" },
  { href: "#contact", label: "ទំនាក់ទំនង" },
];

// Small utility links on the left of the sky-blue masthead. PUC puts
// STUDENT · STAFF · ALUMNI there; on this one-page school site they
// point at the sections parents and students ask about most.
const UTILITY_LINKS = [
  { href: "#programs", label: "សម្រាប់សិស្ស" },
  { href: "#schedule", label: "ម៉ោងរៀន" },
  { href: "#gallery", label: "រូបភាព" },
];

const SOCIAL_BUTTON_CLASS =
  "flex h-11 w-11 items-center justify-center rounded-full bg-navy-900 text-white transition hover:bg-navy-700";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Sky-blue masthead, modelled on puc.edu.kh: utility links on the
          left, the school's logo + name in the centre, contact/social
          buttons on the right. The blue is the sky blue sampled from the
          school logo itself (#0AB1FF); text on it is deep navy, which
          reads far better on this bright blue than white would. It
          scrolls away — the navy menu bar below is the sticky part.
          (No search box: this is a one-page site, and a search that
          finds nothing helps nobody.)
          On phones the masthead condenses — small logo, the name on one
          compact line, and no social row (the floating ContactDock
          covers those contacts) — so the header stays slim where most
          visitors actually see it. Desktop keeps the full masthead. */}
      <div className="bg-[#0AB1FF]">
        <div className="mx-auto max-w-6xl px-4 py-2.5 sm:px-6 sm:py-4 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-4">
          <nav className="hidden items-center gap-5 lg:flex" aria-label="តំណភ្ជាប់រហ័ស">
            {UTILITY_LINKS.map((link) => (
              <a
                key={link.href + link.label}
                href={link.href}
                className="text-sm font-semibold text-navy-950 transition hover:underline hover:underline-offset-4"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a href="#top" className="flex items-center justify-center gap-2 sm:gap-3">
            <Image
              src="/logo.png"
              alt="និមិត្តសញ្ញា AIS"
              width={80}
              height={80}
              className="h-10 w-10 shrink-0 rounded-full sm:h-20 sm:w-20"
              priority
            />
            <span className="min-w-0 leading-tight">
              <span className="block whitespace-nowrap text-base font-bold leading-snug text-navy-950 sm:text-3xl">
                {SCHOOL.nameKm}
              </span>
              <span className="font-display-latin mt-0.5 block whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.22em] text-navy-900 sm:mt-1 sm:text-xs">
                {SCHOOL.nameEn}
              </span>
            </span>
          </a>

          <div className="mt-3 hidden items-center justify-center gap-2 lg:mt-0 lg:flex lg:justify-end">
            <a
              href={SCHOOL.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook របស់សាលា"
              title="Facebook របស់សាលា"
              className={SOCIAL_BUTTON_CLASS}
            >
              <FacebookIcon className="h-5 w-5" />
            </a>
            <a
              href={SCHOOL.telegram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram របស់សាលា"
              title="Telegram របស់សាលា"
              className={SOCIAL_BUTTON_CLASS}
            >
              <TelegramIcon className="h-5 w-5" />
            </a>
            <a
              href={SCHOOL.directorPhoneHref}
              aria-label={`ទូរស័ព្ទទៅសាលា ${SCHOOL.directorPhoneDisplay}`}
              title={`ទូរស័ព្ទ៖ ${SCHOOL.directorPhoneDisplay}`}
              className={SOCIAL_BUTTON_CLASS}
            >
              <PhoneIcon className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Navy menu bar — sticky, like PUC's, sitting under the masthead.
          Menu only, centred; the logo and name live in the masthead. */}
      <div className="sticky top-0 z-50 bg-navy-950 shadow-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-2 px-4 sm:px-6">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "បិទបញ្ជី" : "បើកបញ្ជី"}
            aria-expanded={open}
            className="flex h-11 w-11 items-center justify-center rounded-full text-white transition hover:bg-white/10 lg:hidden"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>

          <nav className="hidden flex-1 items-center justify-center gap-1 lg:flex" aria-label="មាតិកា">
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

          <a
            href={SCHOOL.directorPhoneHref}
            className="ml-auto flex h-11 items-center gap-2 rounded-full bg-gold-500 px-4 text-[15px] font-bold text-navy-950 transition hover:bg-gold-600 lg:hidden"
          >
            <PhoneIcon className="h-5 w-5" />
            {SCHOOL.directorPhoneDisplay}
          </a>
        </div>

        {open ? (
          <nav className="border-t border-white/10 bg-navy-950 px-4 py-3 lg:hidden" aria-label="មាតិកា">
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
      </div>

      {/* Announcement ticker under the menu bar. */}
      <div className="ticker overflow-hidden bg-gold-500 py-2" aria-label="សេចក្ដីជូនដំណឹង">
        <div className="ticker-track flex w-max whitespace-nowrap">
          {[0, 1].map((copy) => (
            <p
              key={copy}
              aria-hidden={copy === 1}
              className="pr-2 text-[15px] font-semibold text-navy-950"
            >
              📣 បើកទទួលពាក្យ ២៤ ម៉ោង ដែលបង្រៀនកម្មវិធី ២ គឺ
              ភាសាអង់គ្លេសទូទៅ ចាប់ពីកម្រិតកុមាររហូតដល់កម្រិតវិទ្យាល័យ និង
              កុំព្យូទ័ររដ្ឋបាល សម្រាប់ប្រើប្រាស់ក្នុងការងារការិយាល័យ
              <span className="mx-6">✦</span>
            </p>
          ))}
        </div>
      </div>
    </>
  );
}
