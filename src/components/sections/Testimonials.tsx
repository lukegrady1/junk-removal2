import { Container } from "@/components/ui/Container";

const testimonials = [
  {
    quote:
      "I've used other services where the price changed the minute they started loading. Ironside gave me a flat price and stuck to it. Professional, fast, and the garage looks better than when I moved in.",
    name: "Sarah M.",
    location: "Worcester",
  },
  {
    quote:
      "Dealing with an estate is hard enough. The Ironside crew was respectful, efficient, and handled everything in two days that would have taken us months. Highly recommend for estate cleanouts.",
    name: "David R.",
    location: "Central MA",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 px-5 md:px-16">
      <Container>
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="p-12 border-2 border-on-surface bg-white"
            >
              <div className="text-oxblood text-xl mb-4">
                &#9733; &#9733; &#9733; &#9733; &#9733;
              </div>
              <blockquote className="font-headline text-2xl leading-snug mb-6">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <p className="uppercase font-bold text-sm tracking-widest">
                {t.name}, {t.location}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
