import { Container } from "@/components/ui/Container";

const steps = [
  {
    number: "1",
    title: "Show us what's going",
    description:
      "Book a time online or by phone. Our crew arrives on schedule for a free, no-obligation walkthrough.",
  },
  {
    number: "2",
    title: "Lock in a flat price",
    description:
      'We provide an all-inclusive flat rate on the spot. No estimates, no "plus labor" surprises.',
  },
  {
    number: "3",
    title: "We carry it all out",
    description:
      "Sit back while we do the heavy lifting. We treat your property with respect, avoiding every wall and corner.",
  },
  {
    number: "4",
    title: "We sweep and leave",
    description:
      "The job isn't done until the space is swept clean. We leave you with nothing but square footage.",
  },
];

export function Process() {
  return (
    <section className="py-24 px-5 md:px-16" id="process">
      <Container>
        <h2 className="font-headline text-5xl text-center mb-16 tracking-tight">
          How we work
        </h2>
        <div className="hard-border-t">
          {steps.map((step) => (
            <div
              key={step.number}
              className="flex flex-col md:flex-row gap-8 py-12 hard-border-b hover:bg-surface-container transition-colors px-4"
            >
              <div className="w-24 h-24 bg-primary flex items-center justify-center shrink-0">
                <span className="font-headline text-3xl font-bold text-white">
                  {step.number}
                </span>
              </div>
              <div className="flex flex-col justify-center">
                <h3 className="font-headline text-2xl font-bold uppercase tracking-tight mb-2">
                  {step.title}
                </h3>
                <p className="text-on-surface/70 text-lg max-w-2xl">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
