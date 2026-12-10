import Image from "next/image";
import { SCHOOL } from "@/data/school";
import { PhoneIcon } from "./icons";

export default function Hero() {
  return (
    <section id="top" className="relative scroll-mt-20 overflow-hidden bg-navy-950">
      {/* Full-width photo hero (PUC-style): the school's real classroom
          photo as background. The photo is small (700px), so it is
          slightly scaled and softened under a deep-navy overlay — the
          headline stack stays crisp. No video, by the school's request. */}
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src="/photos/classroom-wide.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="scale-110 object-cover object-center blur-[1px]"
        />
        {/* Navy gradient overlay, PUC-style: darker behind the centred
            headline and towards the bottom edge, lighter at the edges
            so the real classroom photo stays clearly visible. */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/40 via-navy-950/55 to-navy-950/85" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,13,51,0.55),transparent_72%)]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-32 pt-14 text-center sm:px-6 sm:pb-40 sm:pt-20">
        <div className="mx-auto w-fit rounded-full bg-white p-1 ring-4 ring-gold-500/70">
          <Image
            src="/logo.png"
            alt="និមិត្តសញ្ញា AIS"
            width={80}
            height={80}
            className="h-16 w-16 rounded-full sm:h-20 sm:w-20"
            priority
          />
        </div>

        <p className="mt-7 text-sm font-semibold tracking-[0.25em] text-gold-500 sm:text-base">
          សូមស្វាគមន៍មកកាន់
        </p>

        <h1 className="mt-3 text-4xl font-bold leading-snug text-white sm:text-6xl sm:leading-snug">
          {SCHOOL.nameKm}
        </h1>
        <p className="font-display-latin mt-3 text-xs font-semibold uppercase tracking-[0.3em] text-brand-100 sm:text-base">
          {SCHOOL.nameEn}
        </p>

        <div className="mx-auto mt-6 h-0.5 w-24 rounded-full bg-gold-500" />

        <p className="mt-6 text-lg font-medium text-white sm:text-2xl">
          {SCHOOL.motto.map((m) => m.km).join(" · ")}
        </p>

        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
          សាលាមានកម្មវិធីសិក្សា ២ គឺ ភាសាអង់គ្លេសទូទៅ និង កុំព្យូទ័ររដ្ឋបាល
          សម្រាប់កុមារ ក្មេងជំទង់ និងយុវជន នៅខេត្តព្រៃវែង។
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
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
      </div>
    </section>
  );
}
