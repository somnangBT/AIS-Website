import Image from "next/image";
import { GALLERY_ALBUMS } from "@/data/school";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <SectionHeading
          title="រូបភាពសកម្មភាពសាលា"
          subtitle="រូបភាពពិតពីកម្មវិធី និងថ្នាក់រៀនរបស់សាលា។"
        />

        {GALLERY_ALBUMS.map((album) => (
          <Reveal key={album.title} variant="up">
            <div className="mt-12">
            <h3 className="flex items-center gap-3 text-xl font-semibold text-navy-900">
              <span
                aria-hidden="true"
                className="h-6 w-1.5 rounded-full bg-gold-500"
              />
              {album.title}
            </h3>

            <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
              {album.photos.map((photo) => (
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
          </Reveal>
        ))}
      </div>
    </section>
  );
}
