import { SCHOOL } from "@/data/school";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { MailIcon, PhoneIcon, PinIcon, TelegramIcon } from "./icons";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <SectionHeading
          title="ទំនាក់ទំនង និងការចុះឈ្មោះ"
          subtitle="ការចុះឈ្មោះចូលរៀនត្រូវធ្វើនៅការិយាល័យសាលាផ្ទាល់។ លោកអ្នកអាចទូរស័ព្ទ ឬផ្ញើសារមកសួរព័ត៌មានជាមុនបាន។ អំពីតម្លៃសិក្សា សូមទាក់ទងសាលាតាមលេខខាងក្រោម។"
        />

        <Reveal variant="pop">
          <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
          <a
            href={SCHOOL.directorPhoneHref}
            className="flex items-center gap-4 rounded-3xl bg-gold-500 px-6 py-5 text-navy-950 transition hover:bg-gold-600"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy-950/10">
              <PhoneIcon className="h-6 w-6" />
            </span>
            <span>
              <span className="block text-sm font-semibold">នាយកសាលា — ចុចដើម្បីទូរស័ព្ទ</span>
              <span className="block text-2xl font-bold tracking-wide">
                {SCHOOL.directorPhoneDisplay}
              </span>
            </span>
          </a>

          <a
            href={SCHOOL.managerPhoneHref}
            className="flex items-center gap-4 rounded-3xl bg-navy-900 px-6 py-5 text-white transition hover:bg-navy-800"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10">
              <PhoneIcon className="h-6 w-6" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-brand-100">
                អ្នកគ្រប់គ្រងទូទៅ — ចុចដើម្បីទូរស័ព្ទ
              </span>
              <span className="block text-2xl font-bold tracking-wide">
                {SCHOOL.managerPhoneDisplay}
              </span>
            </span>
          </a>

          <a
            href={SCHOOL.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-3xl bg-brand-500 px-6 py-5 text-white transition hover:bg-navy-700"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15">
              <TelegramIcon className="h-6 w-6" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-brand-100">
                ផ្ញើសារតាម Telegram
              </span>
              <span className="block text-xl font-bold">Telegram របស់សាលា</span>
            </span>
          </a>

          <a
            href={`mailto:${SCHOOL.email}`}
            className="flex items-center gap-4 rounded-3xl bg-slate-100 px-6 py-5 text-navy-900 ring-1 ring-slate-200 transition hover:bg-brand-100"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white">
              <MailIcon className="h-6 w-6 text-navy-800" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-slate-500">អ៊ីមែល</span>
              <span className="block truncate text-lg font-bold">{SCHOOL.email}</span>
            </span>
          </a>
          </div>
        </Reveal>

        <p className="mx-auto mt-8 flex max-w-4xl items-start justify-center gap-2 text-center text-base font-medium text-navy-800 sm:items-center">
          <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold-600 sm:mt-0" />
          ទីតាំងសាលា៖ {SCHOOL.locationKm}
        </p>

        <Reveal variant="up">
          <div className="mx-auto mt-8 max-w-4xl">
          <div className="overflow-hidden rounded-3xl shadow-md ring-1 ring-slate-200">
            <iframe
              src={SCHOOL.mapEmbedUrl}
              title="ផែនទីទីតាំងសាលា"
              aria-label="ផែនទីទីតាំងសាលា"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="h-80 w-full border-0 sm:h-96"
            />
          </div>
          <div className="mt-4 text-center">
            <a
              href={SCHOOL.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-base font-bold text-white transition hover:bg-navy-800"
            >
              <PinIcon className="h-5 w-5 text-gold-500" />
              បើកក្នុង Google Maps
            </a>
          </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
