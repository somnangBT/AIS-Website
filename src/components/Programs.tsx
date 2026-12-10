import Image from "next/image";
import { COMPUTER_COURSES, ENGLISH_GROUPS } from "@/data/school";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { BookIcon, ClockIcon, ComputerIcon } from "./icons";

export default function Programs() {
  return (
    <section id="programs" className="scroll-mt-20 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <SectionHeading
          title="កម្មវិធីសិក្សា"
          subtitle="សាលាមានកម្មវិធីសិក្សា ២។ សូមជ្រើសរើសកម្មវិធីដែលសមនឹងកូនរបស់លោកអ្នក ឬសមនឹងខ្លួនលោកអ្នកផ្ទាល់។"
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-8">
          {/* English program */}
          <Reveal variant="left" className="h-full">
            <article className="h-full overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200">
            <header className="bg-navy-900 px-6 py-5">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-gold-500">
                  <BookIcon />
                </span>
                <div>
                  <h3 className="text-xl font-bold text-white">ភាសាអង់គ្លេសទូទៅ</h3>
                  <p className="text-sm text-brand-100">General English — ៩ កម្រិត</p>
                </div>
              </div>
              <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm font-medium text-white">
                <ClockIcon className="h-4 w-4" />
                រៀនថ្ងៃច័ន្ទ–សុក្រ · ម៉ោង 17:30–19:00
              </p>
            </header>

            <div className="px-6 py-5">
              {ENGLISH_GROUPS.map((group, gi) => (
                <div key={group.title} className={gi > 0 ? "mt-6" : ""}>
                  <h4 className="text-sm font-bold uppercase tracking-wide text-gold-600">
                    {group.title}
                  </h4>
                  <ul className="mt-2 divide-y divide-slate-100">
                    {group.levels.map((level) => (
                      <li key={level.name} className="py-3">
                        <p className="text-base font-bold text-navy-900">{level.name}</p>
                        <p className="mt-0.5 text-sm leading-relaxed text-slate-600">
                          📚 {level.books}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            </article>
          </Reveal>

          {/* Computer program */}
          <Reveal variant="right" className="h-full">
            <article className="h-full overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200">
            <header className="bg-navy-900 px-6 py-5">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-gold-500">
                  <ComputerIcon />
                </span>
                <div>
                  <h3 className="text-xl font-bold text-white">កុំព្យូទ័ររដ្ឋបាល</h3>
                  <p className="text-sm text-brand-100">Computer — ៥ វគ្គ</p>
                </div>
              </div>
              <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm font-medium text-white">
                <ClockIcon className="h-4 w-4" />
                រៀនថ្ងៃសៅរ៍–អាទិត្យ · មាន ៣ វេន
              </p>
            </header>

            <div className="px-6 py-5">
              <ul className="divide-y divide-slate-100">
                {COMPUTER_COURSES.map((course, i) => (
                  <li key={course} className="flex items-center gap-3 py-3.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-navy-800">
                      {i + 1}
                    </span>
                    <p className="text-base font-semibold text-navy-900">{course}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-4 rounded-2xl bg-brand-100/60 px-4 py-3 text-sm leading-relaxed text-slate-700">
                វគ្គកុំព្យូទ័រនីមួយៗរៀននៅថ្ងៃសៅរ៍–អាទិត្យ ដោយលោកអ្នកអាចជ្រើសរើស
                វេនព្រឹក វេនរសៀល ឬវេនយប់ តាមពេលទំនេររបស់លោកអ្នក។
                សូមមើលម៉ោងលម្អិតនៅផ្នែក «ម៉ោងរៀន» ខាងក្រោម។
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <Image
                  src="/photos/classroom-students.jpg"
                  alt="សិស្សកំពុងរៀននៅមុខកុំព្យូទ័រ"
                  width={700}
                  height={394}
                  className="aspect-video w-full rounded-2xl object-cover"
                />
                <Image
                  src="/photos/classroom-desk.jpg"
                  alt="សិស្សរៀនកុំព្យូទ័រតាមតុវែងក្នុងបន្ទប់រៀន"
                  width={462}
                  height={260}
                  className="aspect-video w-full rounded-2xl object-cover"
                />
              </div>
              <p className="mt-2 text-center text-sm text-slate-500">
                បន្ទប់រៀនកុំព្យូទ័ររបស់សាលា
              </p>
            </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
