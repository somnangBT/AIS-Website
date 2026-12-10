import { COMPUTER_SHIFTS } from "@/data/school";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { ClockIcon } from "./icons";

export default function Schedule() {
  return (
    <section id="schedule" className="scroll-mt-20 bg-navy-900">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <SectionHeading
          dark
          title="ម៉ោងរៀន"
          subtitle="ថ្នាក់ភាសាអង់គ្លេសរៀនរៀងរាល់ល្ងាចថ្ងៃធ្វើការ ចំណែកថ្នាក់កុំព្យូទ័ររៀននៅចុងសប្ដាហ៍។"
        />

        <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2">
          <Reveal variant="left" className="h-full">
            <article className="h-full rounded-3xl bg-white p-6">
            <h3 className="flex items-center gap-2 text-lg font-bold text-navy-900">
              <ClockIcon className="h-6 w-6 text-gold-600" />
              ភាសាអង់គ្លេសទូទៅ
            </h3>
            <dl className="mt-4 space-y-3 text-base">
              <div className="flex items-baseline justify-between gap-4 border-b border-slate-100 pb-3">
                <dt className="text-slate-600">ថ្ងៃរៀន</dt>
                <dd className="font-bold text-navy-900">ច័ន្ទ – សុក្រ</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-slate-600">ម៉ោងរៀន</dt>
                <dd className="font-bold text-navy-900">17:30 – 19:00</dd>
              </div>
            </dl>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              គ្រប់កម្រិតទាំង ៩ រៀនក្នុងម៉ោងតែមួយនេះ។
            </p>
            </article>
          </Reveal>

          <Reveal variant="right" className="h-full">
            <article className="h-full rounded-3xl bg-white p-6">
            <h3 className="flex items-center gap-2 text-lg font-bold text-navy-900">
              <ClockIcon className="h-6 w-6 text-gold-600" />
              កុំព្យូទ័ររដ្ឋបាល
            </h3>
            <dl className="mt-4 space-y-3 text-base">
              <div className="flex items-baseline justify-between gap-4 border-b border-slate-100 pb-3">
                <dt className="text-slate-600">ថ្ងៃរៀន</dt>
                <dd className="font-bold text-navy-900">សៅរ៍ – អាទិត្យ</dd>
              </div>
              {COMPUTER_SHIFTS.map((shift) => (
                <div
                  key={shift.name}
                  className="flex items-baseline justify-between gap-4 border-b border-slate-100 pb-3 last:border-b-0 last:pb-0"
                >
                  <dt className="text-slate-600">{shift.name}</dt>
                  <dd className="font-bold text-navy-900">{shift.time}</dd>
                </div>
              ))}
            </dl>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
