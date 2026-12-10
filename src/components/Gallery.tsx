import Image from "next/image";
import { GALLERY_PHOTOS } from "@/data/school";
import SectionHeading from "./SectionHeading";

export default function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <SectionHeading
          title="រូបភាពសកម្មភាពសាលា"
          subtitle="រូបភាពពិតពីកម្មវិធី និងថ្នាក់រៀនរបស់សាលា។"
        />

        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
          {GALLERY_PHOTOS.map((photo) => (
            <figure key={photo.src}>
              <Image
                src={photo.src}
                alt={photo.alt}
                width={565}
                height={377}
                className="aspect-[4/3] w-full rounded-2xl object-cover shadow-sm ring-1 ring-slate-200"
              />
              <figcaption className="mt-2 text-center text-sm text-slate-600">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
