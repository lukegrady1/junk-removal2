"use client";

import { Star } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { FadeIn } from "@/components/motion/FadeIn";
import { ClosingCTA } from "@/components/sections/ClosingCTA";

const reviews = [
  {
    name: "Donna Marchetti",
    location: "Auburn",
    quote:
      "Fast, professional, and left the garage cleaner than they found it. Best in Worcester.",
  },
  {
    name: "Mark Sullivan",
    location: "Worcester",
    quote:
      "Called at 8 AM, junk was gone by noon. Fair pricing and no hidden fees. I\u2019ve used several services in the past, but Ironside is the only one I\u2019ll call from now on. Highly recommended for commercial cleanouts.",
  },
  {
    name: "Sarah Jenkins",
    location: "Shrewsbury",
    quote:
      "Saved me a week of work. The team was respectful and incredibly efficient with a massive basement haul.",
  },
  {
    name: "Robert Chen",
    location: "Holden",
    quote:
      "They handled a difficult piano removal with ease. Truly skilled pros who care about not damaging your walls. I\u2019m impressed by their equipment and attitude.",
  },
  {
    name: "Linda G.",
    location: "Millbury",
    quote:
      "No-nonsense pricing. What they quoted is what I paid. Refreshing experience.",
  },
  {
    name: "James Patterson",
    location: "Leicester",
    quote:
      "Ironside is the real deal. They arrived exactly on time, were wearing professional uniforms, and handled the entire estate cleanout with dignity and speed. It was a massive job and they didn\u2019t break a sweat. Absolutely 5 stars.",
  },
];

function Stars({ size = 18, className = "" }: { size?: number; className?: string }) {
  return (
    <div className={`flex gap-1 ${className}`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className="text-primary"
          fill="currentColor"
        />
      ))}
    </div>
  );
}

export default function ReviewsPage() {
  return (
    <>
      {/* Hero Header */}
      <header className="pt-24 pb-20 px-5 md:px-16 text-center md:text-left">
        <div className="max-w-[1280px] mx-auto">
          <FadeIn>
            <div className="flex items-center gap-4 justify-center md:justify-start mb-6">
              <span className="font-headline text-6xl tracking-tighter">
                {siteConfig.stats.rating}
              </span>
              <Stars size={28} />
            </div>
            <p className="font-headline text-3xl text-secondary border-t-4 border-on-surface inline-block pt-4 uppercase tracking-tight">
              Central Mass Trusted Haulers
            </p>
          </FadeIn>
        </div>
      </header>

      {/* Reviews Grid */}
      <section className="px-5 md:px-16 pb-20">
        <div className="max-w-[1280px] mx-auto">
          <div className="columns-1 md:columns-3 gap-6 space-y-6">
            {reviews.map((review) => (
              <FadeIn key={review.name}>
                <div className="break-inside-avoid border-2 border-on-surface bg-white p-8 transition-all duration-200 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[6px_6px_0px_var(--color-on-surface)]">
                  <Stars size={18} className="mb-4" />
                  <blockquote className="font-body text-lg italic mb-6">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                  <p className="font-bold text-sm">{review.name}</p>
                  <p className="text-secondary text-sm uppercase tracking-widest">
                    {review.location}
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
