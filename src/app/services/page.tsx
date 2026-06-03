import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/motion/FadeIn";
import { ClosingCTA } from "@/components/sections/ClosingCTA";

export const metadata = {
  title: "Services",
  description:
    "Rugged, reliable, and professional junk removal for Worcester and Central Massachusetts. We handle the heavy lifting so you don't have to.",
};

const services = [
  {
    title: "Whole-home and estate cleanouts",
    description:
      "Comprehensive removal services for entire properties. We specialize in handling sensitive estate situations with speed and respect, clearing everything from attic to cellar.",
    image: "/images/services/estate-cleanout.jpg",
  },
  {
    title: "Furniture and appliance removal",
    description:
      "From old refrigerators to oversized sectional sofas, we remove heavy items safely. No need to lift a finger\u2014we navigate tight hallways and stairs with precision.",
    image: "/images/services/furniture-removal.jpg",
  },
  {
    title: "Garage and attic and basement clear-outs",
    description:
      "Reclaim your storage spaces. We clear decades of accumulated clutter, leaving your basement or garage floor-swept and ready for a fresh start.",
    image: "/images/services/garage-clearout.jpg",
  },
  {
    title: "Construction and demolition debris",
    description:
      "Efficient disposal for contractors and DIY renovators. We haul away drywall, wood, tile, and concrete, keeping your job site safe and clear.",
    image: "/images/services/construction-debris.jpg",
  },
  {
    title: "Yard waste and shed removal",
    description:
      "Exterior clean-ups including brush, branches, and old outdoor structures. We dismantle sheds and haul the materials away, leaving your yard pristine.",
    image: "/images/services/yard-waste.jpg",
  },
  {
    title: "Single-item pickup",
    description:
      "Just have one thing? No problem. We provide fast, cost-effective pickup for single heavy items like hot tubs, mattresses, or pianos.",
    image: "/images/services/single-item.jpg",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Header */}
      <header className="py-20 px-5 md:px-16">
        <div className="max-w-[1280px] mx-auto border-b-4 border-on-surface pb-20">
          <h1 className="font-headline text-6xl uppercase tracking-tighter mb-6">
            Our Services
          </h1>
          <p className="text-on-surface-variant max-w-2xl text-lg">
            Rugged, reliable, and professional junk removal for Worcester and
            Central Massachusetts. We handle the heavy lifting so you don&apos;t
            have to.
          </p>
        </div>
      </header>

      {/* Service Rows */}
      <div className="max-w-[1280px] mx-auto py-20 px-5 md:px-16 flex flex-col gap-32">
        {services.map((service) => (
          <FadeIn key={service.title}>
            <article className="flex flex-col gap-8">
              {/* Image */}
              <div className="relative aspect-[16/9] overflow-hidden border-2 border-on-surface">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 1280px"
                  className="object-cover grayscale-[0.2] contrast-125"
                />
              </div>

              {/* Content grid */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                <div className="md:col-span-8">
                  <h2 className="font-headline text-5xl uppercase tracking-tighter mb-4">
                    {service.title}
                  </h2>
                  <p className="text-on-surface-variant max-w-xl text-lg">
                    {service.description}
                  </p>
                </div>
                <div className="md:col-span-4 flex md:justify-end">
                  <Button href="/contact" variant="primary" size="lg">
                    Book your haul
                  </Button>
                </div>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>

      {/* Closing CTA */}
      <ClosingCTA headline="Ready to clear the way?" />
    </>
  );
}
