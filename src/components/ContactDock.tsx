"use client";

import { useEffect, useState } from "react";
import { SCHOOL } from "@/data/school";
import { FacebookIcon, PhoneIcon, TelegramIcon } from "./icons";

// Floating quick-contact dock, modelled on the vertical pill on the
// user's portfolio: a white/translucent pill fixed to the right edge,
// a green "available" dot on top, then round tap targets for Facebook
// and phone, and a larger Telegram button at the bottom. Most visitors
// are on phones, so the school's three fastest contact routes stay one
// thumb-tap away at all times. z-40 keeps it above page content but
// below the sticky header (z-50) and its mobile menu.
export default function ContactDock() {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setEntered(true), 500);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div
      aria-label="ទំនាក់ទំនងរហ័ស"
      className={`fixed right-2 top-1/2 z-40 flex -translate-y-1/2 flex-col items-center gap-2 rounded-full bg-white/90 p-2 shadow-lg ring-1 ring-slate-900/10 backdrop-blur transition-all duration-500 ease-out sm:right-4 ${
        entered
          ? ""
          : "motion-safe:translate-x-10 motion-safe:scale-90 motion-safe:opacity-0"
      }`}
    >
      <span
        aria-hidden="true"
        className="mt-1 h-2.5 w-2.5 rounded-full bg-green-500 ring-4 ring-green-500/25"
      />
      <a
        href={SCHOOL.facebook}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook របស់សាលា"
        title="Facebook របស់សាលា"
        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1877f2]/10 text-[#1877f2] transition hover:bg-[#1877f2] hover:text-white"
      >
        <FacebookIcon className="h-5 w-5" />
      </a>
      <a
        href={SCHOOL.directorPhoneHref}
        aria-label="ទូរស័ព្ទទៅសាលា"
        title="ទូរស័ព្ទទៅសាលា"
        className="flex h-11 w-11 items-center justify-center rounded-full bg-green-500/10 text-green-600 transition hover:bg-green-500 hover:text-white"
      >
        <PhoneIcon className="h-5 w-5" />
      </a>
      <a
        href={SCHOOL.telegram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Telegram របស់សាលា"
        title="Telegram របស់សាលា"
        className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-brand-500 text-white shadow-md transition hover:bg-navy-700"
      >
        <TelegramIcon className="h-6 w-6" />
      </a>
    </div>
  );
}
