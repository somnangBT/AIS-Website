import Image from "next/image";
import Reveal from "./Reveal";

// Two program cards overlapping the bottom of the photo hero — the
// "Choosing the Right Path / Commitment to Excellence" pattern from
// PUC's homepage, adapted to AIS's two programs. Each card links down
// to the full Programs section.
const CARDS = [
  {
    title: "ភាសាអង់គ្លេសទូទៅ",
    en: "General English",
    photo: "/photos/ceremony-certificate-2.jpg",
    photoWidth: 565,
    photoHeight: 377,
    alt: "សិស្សកាន់វិញ្ញាបនបត្របញ្ចប់ការសិក្សា",
    text: "៩ កម្រិត ចាប់ពីកម្រិតកុមារ ដល់កម្រិតវិទ្យាល័យ រៀនរៀងរាល់ល្ងាច ថ្ងៃច័ន្ទ–សុក្រ ម៉ោង 17:30–19:00។",
  },
  {
    title: "កុំព្យូទ័ររដ្ឋបាល",
    en: "Computer",
    photo: "/photos/classroom-students.jpg",
    photoWidth: 700,
    photoHeight: 394,
    alt: "សិស្សកំពុងរៀននៅមុខកុំព្យូទ័រ",
    text: "៥ វគ្គ — MS Word, Excel, PowerPoint, Google និង AI មូលដ្ឋាន រៀនថ្ងៃសៅរ៍–អាទិត្យ មាន ៣ វេនឱ្យជ្រើសរើស។",
  },
];

export default function FeatureCards() {
  return (
    <section aria-label="កម្មវិធីសិក្សាសំខាន់ៗ" className="relative z-20">
      <div className="mx-auto -mt-16 grid max-w-5xl gap-6 px-4 sm:-mt-24 sm:grid-cols-2 sm:px-6">
        {CARDS.map((card, i) => (
          <Reveal
            key={card.title}
            variant={i === 0 ? "left" : "right"}
            className="h-full"
          >
            <article className="h-full overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-slate-200">
            <Image
              src={card.photo}
              alt={card.alt}
              width={card.photoWidth}
              height={card.photoHeight}
              className="h-44 w-full object-cover sm:h-52"
            />
            <div className="p-6">
              <h2 className="text-xl font-bold text-navy-900">{card.title}</h2>
              <p className="mt-0.5 text-sm font-medium text-slate-500">{card.en}</p>
              <p className="mt-3 text-base leading-relaxed text-slate-700">{card.text}</p>
              <a
                href="#programs"
                className="mt-4 inline-flex items-center gap-1.5 font-bold text-gold-600 transition hover:text-gold-500"
              >
                មើលបន្ថែម <span aria-hidden="true">→</span>
              </a>
            </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
