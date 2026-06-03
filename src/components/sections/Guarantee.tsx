import { ShieldCheck, Shield, Recycle } from "lucide-react";
import { Container } from "@/components/ui/Container";

const credentials = [
  { icon: ShieldCheck, label: "MA HIC Licensed" },
  { icon: Shield, label: "Full Liability Insurance" },
  { icon: Recycle, label: "Eco-Friendly Disposal" },
];

export function Guarantee() {
  return (
    <section className="bg-surface-container-high py-16 border-y-2 border-on-surface px-5 md:px-16">
      <Container>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="uppercase font-headline text-3xl font-bold tracking-tight mb-6">
              The Ironside Guarantee
            </h2>
            <p className="text-lg text-on-surface/80 leading-relaxed">
              If you&apos;re not 100% satisfied with the cleanliness of your
              space after we&apos;ve finished, we&apos;ll come back and make it
              right at no additional cost. No fine print, just professional
              service.
            </p>
          </div>
          <div className="flex flex-col gap-6">
            {credentials.map((cred) => (
              <div
                key={cred.label}
                className="flex items-center gap-4 opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300"
              >
                <cred.icon className="w-8 h-8" />
                <span className="font-headline font-bold text-lg">
                  {cred.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
