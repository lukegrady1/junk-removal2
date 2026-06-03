import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { FadeIn } from "@/components/motion/FadeIn";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { Statement } from "@/components/sections/Statement";
import { Process } from "@/components/sections/Process";
import { GalleryPreview } from "@/components/sections/GalleryPreview";
import { Testimonials } from "@/components/sections/Testimonials";
import { Guarantee } from "@/components/sections/Guarantee";
import { FAQ } from "@/components/sections/FAQ";
import { ClosingCTA } from "@/components/sections/ClosingCTA";

export const metadata: Metadata = {
  title: `${siteConfig.businessName} | Gone for Good.`,
  description: `Professional junk removal for ${siteConfig.serviceArea}. Strong backs, straight pricing, and a swept floor before we drive away. Rated ${siteConfig.stats.rating} stars.`,
};

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <FadeIn>
        <ServicesOverview />
      </FadeIn>
      <FadeIn>
        <Statement />
      </FadeIn>
      <FadeIn>
        <Process />
      </FadeIn>
      <FadeIn>
        <GalleryPreview />
      </FadeIn>
      <FadeIn>
        <Testimonials />
      </FadeIn>
      <FadeIn>
        <Guarantee />
      </FadeIn>
      <FadeIn>
        <FAQ />
      </FadeIn>
      <ClosingCTA />
    </>
  );
}
