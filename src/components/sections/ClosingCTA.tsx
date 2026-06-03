import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";

type ClosingCTAProps = {
  headline?: string;
};

export function ClosingCTA({
  headline = "Ready to clear the air?",
}: ClosingCTAProps) {
  return (
    <section className="bg-primary py-24 text-white text-center px-5 md:px-16">
      <h2 className="font-headline text-4xl md:text-6xl tracking-tighter mb-6">
        {headline}
      </h2>
      <Link
        href={siteConfig.phoneHref}
        className="font-headline text-2xl opacity-80 hover:opacity-100 transition-opacity block mb-8"
      >
        {siteConfig.phone}
      </Link>
      <Button
        href="/contact"
        variant="secondary"
        size="lg"
        className="bg-on-surface text-white uppercase tracking-widest hover:bg-primary-container"
      >
        Book your haul
      </Button>
    </section>
  );
}
