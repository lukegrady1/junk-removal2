import Image from "next/image";
import { FadeIn } from "@/components/motion/FadeIn";
import { ClosingCTA } from "@/components/sections/ClosingCTA";

export const metadata = {
  title: "Gallery",
  description:
    "Documentation of professional, heavy-duty debris removal across Central Massachusetts. No fluff. Just clean results.",
};

type GalleryImage = {
  src: string;
  alt: string;
  colSpan: string;
  rowSpan?: string;
};

type GallerySection = {
  title: string;
  images: GalleryImage[];
};

const sections: GallerySection[] = [
  {
    title: "Full Estate & Attic Cleanouts",
    images: [
      {
        src: "/images/gallery/cleanout-before-after.jpg",
        alt: "Full estate cleanout before and after",
        colSpan: "col-span-12 md:col-span-8",
        rowSpan: "row-span-2",
      },
      {
        src: "/images/gallery/dumpster-filling.jpg",
        alt: "Dumpster being filled with estate debris",
        colSpan: "col-span-6 md:col-span-4",
      },
      {
        src: "/images/gallery/cleared-garage.jpg",
        alt: "Cleared and swept garage",
        colSpan: "col-span-6 md:col-span-4",
      },
    ],
  },
  {
    title: "Construction & Renovation Debris",
    images: [
      {
        src: "/images/gallery/construction-work.jpg",
        alt: "Construction debris removal in progress",
        colSpan: "col-span-12 md:col-span-4",
        rowSpan: "row-span-2",
      },
      {
        src: "/images/gallery/truck-loaded.jpg",
        alt: "Fully loaded junk removal truck",
        colSpan: "col-span-12 md:col-span-8",
      },
      {
        src: "/images/gallery/debris-pile.jpg",
        alt: "Construction debris pile ready for removal",
        colSpan: "col-span-6 md:col-span-4",
      },
      {
        src: "/images/gallery/cleared-site.jpg",
        alt: "Cleared construction site",
        colSpan: "col-span-6 md:col-span-4",
      },
    ],
  },
  {
    title: "Furniture & Yard Waste Disposal",
    images: [
      {
        src: "/images/gallery/furniture-removal.jpg",
        alt: "Furniture removal from residential home",
        colSpan: "col-span-4 md:col-span-3",
      },
      {
        src: "/images/gallery/yard-waste-before-after.jpg",
        alt: "Yard waste removal before and after",
        colSpan: "col-span-4 md:col-span-6",
      },
      {
        src: "/images/gallery/secured-load.jpg",
        alt: "Secured load on truck bed",
        colSpan: "col-span-4 md:col-span-3",
      },
    ],
  },
];

export default function GalleryPage() {
  return (
    <>
      {/* Header */}
      <header className="py-20 px-5 md:px-16">
        <div className="max-w-[1280px] mx-auto">
          <div className="border-l-8 border-primary pl-8">
            <h1 className="font-headline text-4xl md:text-6xl uppercase tracking-tighter mb-4">
              The Haul History
            </h1>
            <p className="text-on-surface-variant max-w-xl text-lg">
              Documentation of professional, heavy-duty debris removal across
              Central Massachusetts. No fluff. Just clean results.
            </p>
          </div>
        </div>
      </header>

      {/* Gallery Sections */}
      {sections.map((section) => (
        <div key={section.title}>
          {/* Category Header */}
          <div className="bg-on-surface text-white py-4 px-5 md:px-16">
            <h2 className="font-bold text-2xl uppercase tracking-widest">
              {section.title}
            </h2>
          </div>

          {/* Masonry Grid */}
          <FadeIn>
            <div className="grid grid-cols-12 auto-rows-[250px] md:auto-rows-[400px]">
              {section.images.map((image) => (
                <div
                  key={image.src}
                  className={`relative overflow-hidden border-2 border-on-surface ${image.colSpan} ${image.rowSpan ?? ""}`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover hover:brightness-110 transition-all duration-300"
                  />
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      ))}

      {/* Closing CTA */}
      <ClosingCTA headline="Ready to reclaim your space?" />
    </>
  );
}
