import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const images = [
  {
    src: "/images/home/gallery-1.jpg",
    alt: "Junk removal project before and after",
  },
  {
    src: "/images/home/gallery-2.jpg",
    alt: "Clean space after junk removal",
  },
  {
    src: "/images/home/gallery-3.jpg",
    alt: "Professional junk removal in progress",
  },
];

export function GalleryPreview() {
  return (
    <section>
      <div className="grid grid-cols-4">
        {images.map((img, i) => (
          <div
            key={img.src}
            className={`relative h-[400px] ${i === 1 ? "col-span-2" : "col-span-1"}`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes={i === 1 ? "50vw" : "25vw"}
              className="object-cover"
            />
          </div>
        ))}
      </div>
      <div className="hard-border-b py-6 text-center">
        <Link
          href="/gallery"
          className="inline-flex items-center gap-2 font-headline font-bold uppercase tracking-widest text-sm hover:opacity-70 transition-opacity"
        >
          See the work
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
