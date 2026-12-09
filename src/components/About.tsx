import { SCHOOL } from "@/data/school";
import SectionHeading from "./SectionHeading";
import { PinIcon } from "./icons";

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <SectionHeading title="អំពីសាលា" />

        <p className="mx-auto mt-6 max-w-3xl text-center text-base leading-loose text-slate-700 sm:text-lg sm:leading-loose">
          {SCHOOL.nameKm} ({SCHOOL.shortName}) ជាសាលាឯកជនមួយនៅរាជធានីភ្នំពេញ
          ដែលបង្រៀនកម្មវិធី ២ គឺ <strong className="text-navy-900">ភាសាអង់គ្លេសទូទៅ</strong>{" "}
          ចាប់ពីកម្រិតកុមាររហូតដល់កម្រិតវិទ្យាល័យ និង{" "}
          <strong className="text-navy-900">កុំព្យូទ័ររដ្ឋបាល</strong>{" "}
          សម្រាប់ប្រើប្រាស់ក្នុងការងារការិយាល័យ។ ថ្នាក់ភាសាអង់គ្លេសរៀននៅពេលល្ងាច
          ចំណែកថ្នាក់កុំព្យូទ័ររៀននៅថ្ងៃសៅរ៍–អាទិត្យ។
        </p>

        <p className="mx-auto mt-4 flex max-w-3xl items-center justify-center gap-2 text-center text-base font-medium text-navy-800">
          <PinIcon className="h-5 w-5 shrink-0 text-gold-600" />
          {SCHOOL.locationKm}
        </p>

        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {SCHOOL.motto.map((value) => (
            <div
              key={value.en}
              className="rounded-2xl border border-slate-200 bg-brand-100/50 px-4 py-5 text-center"
            >
              <p className="text-xl font-bold text-navy-900 sm:text-2xl">{value.km}</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500 sm:text-sm">
                {value.en}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
