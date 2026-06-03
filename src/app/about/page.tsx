import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { FadeIn } from "@/components/motion/FadeIn";
import { ClosingCTA } from "@/components/sections/ClosingCTA";

export const metadata = {
  title: "About",
  description:
    "Founded in Worcester in 2018, IRONSIDE Junk Removal delivers industrial-grade professionalism to the residential doorstep. Learn our story.",
};

const values = [
  {
    number: "01",
    title: "One Flat Price",
    description:
      "No estimates that double at the curb. We provide transparent, volume-based pricing that covers labor, transport, and disposal fees in one upfront number.",
  },
  {
    number: "02",
    title: "Respect for Property",
    description:
      "We treat your home or site like a cleanroom. Our crews use protective floor runners and careful maneuvering to ensure not a single scratch is left behind.",
  },
  {
    number: "03",
    title: "Eco-Conscious Sorting",
    description:
      "We keep usable stuff out of the dump. Every load is sorted to divert recyclables and donate furniture to local Worcester charities whenever possible.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-16 px-5 md:px-16">
        <div className="max-w-[1280px] mx-auto py-20 border-b-4 border-on-surface">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            {/* Text */}
            <div className="md:col-span-7">
              <FadeIn>
                <p className="text-primary uppercase font-bold text-sm tracking-widest mb-4">
                  Built in Worcester
                </p>
                <h1 className="font-headline text-4xl md:text-6xl tracking-tighter mb-8">
                  From One Truck To A Fleet.
                </h1>
                <div className="space-y-6 text-on-surface-variant text-lg max-w-xl">
                  <p>
                    IRONSIDE didn&apos;t start in a boardroom. It started in 2018
                    with a single second-hand dump truck and a mission to provide
                    the most reliable junk removal service in Central
                    Massachusetts.
                  </p>
                  <p>
                    Founded in Worcester, we saw a gap in the industry:
                    homeowners and contractors were tired of hidden fees and
                    unreliable crews. We built this company on the idea of
                    industrial-grade professionalism brought to the residential
                    doorstep.
                  </p>
                  <p>
                    Today, our full crew and expanded fleet handle the heaviest
                    hauls with the same grit and precision we had on day one. We
                    don&apos;t just clear spaces; we engineer logistics to make
                    your toughest cleanouts effortless.
                  </p>
                </div>
              </FadeIn>
            </div>

            {/* Image */}
            <div className="md:col-span-5">
              <FadeIn delay={0.2}>
                <div className="border-4 border-on-surface p-2 bg-white">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src="/images/about/crew.jpg"
                      alt="The Ironside Junk Removal crew"
                      fill
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="object-cover grayscale contrast-125"
                    />
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-tertiary py-20 px-5 md:px-16">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                value: siteConfig.stats.years,
                label: "Years Hauling",
              },
              {
                value: siteConfig.stats.projects,
                label: "Loads Cleared",
              },
              {
                value: siteConfig.stats.townsCovered,
                label: "Towns Covered",
              },
            ].map((stat) => (
              <FadeIn key={stat.label}>
                <div className="border-2 border-on-tertiary-container p-10 text-center">
                  <p className="font-headline text-6xl text-white tracking-tighter mb-2">
                    {stat.value}
                  </p>
                  <p className="uppercase tracking-widest font-bold text-sm text-on-tertiary-container">
                    {stat.label}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-5 md:px-16">
        <div className="max-w-[1280px] mx-auto">
          <FadeIn>
            <h2 className="border-l-8 border-primary pl-8 font-headline text-5xl tracking-tighter mb-16">
              The Ironside Standard
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value) => (
              <FadeIn key={value.number}>
                <div className="flex flex-col gap-6">
                  <div className="w-14 h-14 bg-oxblood text-white flex items-center justify-center font-headline text-xl font-bold">
                    {value.number}
                  </div>
                  <h3 className="font-headline text-2xl tracking-tight">
                    {value.title}
                  </h3>
                  <p className="text-on-surface-variant text-lg">
                    {value.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <ClosingCTA headline="Clear the clutter today." />
    </>
  );
}
