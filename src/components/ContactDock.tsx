"use client";

import { useEffect, useState } from "react";
import { SCHOOL } from "@/data/school";
import { ChatIcon, CloseIcon, FacebookIcon, PhoneIcon, TelegramIcon } from "./icons";

// Floating quick-contact button: a single round sky button low on the
// right edge (kept high enough to clear in-app browser bottom bars).
// Tapping it fans the school's three contact routes upward — Facebook,
// phone, Telegram — each with a small Khmer label chip, because most
// visitors are on phones and may not read icons alone. Tapping the
// button again, a contact, or anywhere outside closes it. z-40 keeps
// it above page content but below the sticky header (z-50) and its
// mobile menu.
const CONTACTS = [
  {
    key: "facebook",
    href: SCHOOL.facebook,
    external: true,
    label: "Facebook",
    ariaLabel: "Facebook របស់សាលា",
    className:
      "bg-[#1877f2]/10 text-[#1877f2] hover:bg-[#1877f2] hover:text-white",
    Icon: FacebookIcon,
  },
  {
    key: "phone",
    href: SCHOOL.directorPhoneHref,
    external: false,
    label: "ទូរស័ព្ទ",
    ariaLabel: "ទូរស័ព្ទទៅសាលា",
    className:
      "bg-green-500/10 text-green-600 hover:bg-green-500 hover:text-white",
    Icon: PhoneIcon,
  },
  {
    key: "telegram",
    href: SCHOOL.telegram,
    external: true,
    label: "Telegram",
    ariaLabel: "Telegram របស់សាលា",
    className:
      "bg-[#229ed9]/10 text-[#229ed9] hover:bg-[#229ed9] hover:text-white",
    Icon: TelegramIcon,
  },
];

export default function ContactDock() {
  const [entered, setEntered] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setEntered(true), 500);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open ]);

  return (
    <>
      {open && (
        <button
          type="button"
          aria-hidden="true"
          tabIndex={-1}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-30 cursor-default"
        />
      )}
      <div
        className={`fixed bottom-24 right-3 z-40 flex flex-col items-end gap-3 transition-all duration-500 ease-out sm:bottom-8 sm:right-5 ${
          entered
            ? ""
            : "motion-safe:translate-y-4 motion-safe:scale-90 motion-safe:opacity-0"
        }`}
      >
        <div
          aria-hidden={!open}
          className={`flex flex-col items-end gap-3 ${
            open ? "" : "pointer-events-none"
          }`}
        >
          {CONTACTS.map(({ key, href, external, label, ariaLabel, className, Icon }, i) => (
            <a
              key={key}
              href={href}
              {...(external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              aria-label={ariaLabel}
              title={ariaLabel}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              style={{
                transitionDelay: open
                  ? `${(CONTACTS.length - 1 - i) * 40}ms`
                  : "0ms",
              }}
              className={`flex items-center gap-2 motion-safe:transition-all motion-safe:duration-300 motion-safe:ease-out ${
                open
                  ? "motion-safe:translate-y-0 motion-safe:scale-100 motion-safe:opacity-100"
                  : "motion-safe:translate-y-3 motion-safe:scale-90 motion-safe:opacity-0"
              }`}
            >
              <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-navy-900 shadow-md ring-1 ring-slate-900/10">
                {label}
              </span>
              <span
                className={`flex h-[46px] w-[46px] items-center justify-center rounded-full shadow-lg ring-1 ring-slate-900/10 backdrop-blur transition-colors ${className}`}
              >
                <Icon className="h-5 w-5" />
              </span>
            </a>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "បិទទំនាក់ទំនងរហ័ស" : "ទំនាក់ទំនងរហ័ស"}
          title="ទំនាក់ទំនងរហ័ស"
          className="relative flex h-[52px] w-[52px] items-center justify-center rounded-full bg-brand-500 text-white shadow-lg transition hover:bg-navy-700"
        >
          <span
            aria-hidden="true"
            className={`flex items-center justify-center motion-safe:transition-transform motion-safe:duration-300 ${
              open ? "motion-safe:rotate-90" : ""
            }`}
          >
            {open ? (
              <CloseIcon className="h-6 w-6" />
            ) : (
              <ChatIcon className="h-6 w-6" />
            )}
          </span>
          <span
            aria-hidden="true"
            className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full bg-green-500 ring-2 ring-white"
          />
        </button>
      </div>
    </>
  );
}
