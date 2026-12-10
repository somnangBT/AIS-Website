import Image from "next/image";
import { SCHOOL } from "@/data/school";
import { MailIcon, PhoneIcon, PinIcon, TelegramIcon } from "./icons";

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col items-center gap-5 text-center">
          <Image
            src="/logo.png"
            alt="AIS logo"
            width={64}
            height={64}
            className="h-16 w-16 rounded-full bg-white p-0.5"
          />
          <div>
            <p className="text-lg font-bold text-white">{SCHOOL.nameKm}</p>
            <p className="font-display-latin mt-0.5 text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
              {SCHOOL.nameEn} ({SCHOOL.shortName})
            </p>
            <p className="mt-2 text-sm text-brand-100">
              {SCHOOL.motto.map((m) => m.km).join(" · ")}
            </p>
          </div>

          <div className="flex flex-col items-center gap-2 text-sm sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6">
            <a
              href={SCHOOL.directorPhoneHref}
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <PhoneIcon className="h-4 w-4 text-gold-500" />
              នាយកសាលា៖ {SCHOOL.directorPhoneDisplay}
            </a>
            <a
              href={SCHOOL.managerPhoneHref}
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <PhoneIcon className="h-4 w-4 text-gold-500" />
              អ្នកគ្រប់គ្រងទូទៅ៖ {SCHOOL.managerPhoneDisplay}
            </a>
            <a
              href={SCHOOL.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <TelegramIcon className="h-4 w-4 text-gold-500" />
              Telegram
            </a>
            <a
              href={`mailto:${SCHOOL.email}`}
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <MailIcon className="h-4 w-4 text-gold-500" />
              {SCHOOL.email}
            </a>
          </div>

          <p className="inline-flex items-center gap-1.5 text-sm text-slate-400">
            <PinIcon className="h-4 w-4 text-gold-500" />
            {SCHOOL.locationKm}
          </p>
        </div>

        <div className="mt-8 border-t border-white/10 pt-5 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} {SCHOOL.nameKm} ({SCHOOL.shortName})
          <p className="mt-1.5">
            អភិវឌ្ឍន៍ដោយ{" "}
            <a
              href="https://portfolio-with-nextjs-sigma.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-display-latin font-medium tracking-wide text-slate-400 transition hover:text-gold-500 hover:underline"
            >
              YORN Somnang
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
