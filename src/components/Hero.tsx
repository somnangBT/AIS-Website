import Image from "next/image";
import { SCHOOL } from "@/data/school";
import { PhoneIcon } from "./icons";

export default function Hero() {
  return (
    <section id="top" className="bg-gradient-to-b from-navy-900 via-navy-800 to-navy-700">
      <div className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6 sm:py-20">
        <div className="mx-auto w-fit rounded-full bg-white p-1.5 ring-4 ring-gold-500/70">
          <Image
            src="/logo.png"
            alt="និមិត្តសញ្ញា AIS"
            width={128}
            height={128}
            className="h-24 w-24 rounded-full sm:h-32 sm:w-32"
            priority
          />
        </div>

        <h1 className="mt-6 text-3xl font-bold leading-snug text-white sm:text-5xl sm:leading-snug">
          {SCHOOL.nameKm}
        </h1>
        <p className="mt-2 text-sm font-semibold uppercase tracking-[0.2em] text-gold-500 sm:text-base">
          {SCHOOL.nameEn}
        </p>

        <p className="mt-5 text-base font-medium text-brand-100 sm:text-lg">
          {SCHOOL.motto.map((m) => m.km).join(" · ")}
        </p>

        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
          សាលាមានកម្មវិធីសិក្សា ២ គឺ ភាសាអង់គ្លេសទូទៅ និង កុំព្យូទ័ររដ្ឋបាល
          សម្រាប់កុមារ ក្មេងជំទង់ និងយុវជន នៅរាជធានីភ្នំពេញ។
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#programs"
            className="flex h-13 w-full items-center justify-center rounded-full bg-gold-500 px-7 text-base font-bold text-navy-950 transition hover:bg-gold-600 sm:w-auto sm:text-lg"
          >
            មើលកម្មវិធីសិក្សា
          </a>
          <a
            href="#contact"
            className="flex h-13 w-full items-center justify-center gap-2 rounded-full border-2 border-white/70 px-7 text-base font-bold text-white transition hover:bg-white hover:text-navy-900 sm:w-auto sm:text-lg"
          >
            <PhoneIcon className="h-5 w-5" />
            ទាក់ទងសាលា
          </a>
        </div>

        <figure className="mx-auto mt-10 max-w-3xl">
          <Image
            src="/photos/classroom-wide.jpg"
            alt="បន្ទប់រៀនកុំព្យូទ័ររបស់សាលា សិស្សកំពុងរៀន"
            width={700}
            height={394}
            className="aspect-video w-full rounded-3xl object-cover shadow-lg ring-4 ring-gold-500/60"
          />
          <figcaption className="mt-3 text-sm text-brand-100">
            បន្ទប់រៀនកុំព្យូទ័ររបស់សាលា — ថ្នាក់ចុងសប្ដាហ៍ (សៅរ៍–អាទិត្យ)
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
