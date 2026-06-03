import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";

export function Hero() {
  return (
    <section className="h-[calc(100vh-64px)] flex flex-col md:flex-row">
      {/* Left panel */}
      <div className="md:w-1/3 bg-primary text-white p-12 lg:p-16 flex flex-col justify-center">
        <h1 className="font-headline text-4xl md:text-6xl font-extrabold tracking-tighter leading-[1.1] mb-6">
          Gone for good.
          <br />
          Done for you.
        </h1>
        <p className="text-lg opacity-90 mb-8">
          Strong backs, straight pricing, and a swept floor before we drive
          away.
        </p>
        <div className="flex flex-col gap-4">
          <Button href="/contact" variant="white" size="lg">
            Book your haul
          </Button>
          <Link
            href={siteConfig.phoneHref}
            className="font-headline text-2xl tracking-tight hover:opacity-80 transition-opacity"
          >
            {siteConfig.phone}
          </Link>
        </div>
      </div>

      {/* Right image */}
      <div className="relative h-[400px] md:h-auto md:w-2/3">
        <Image
          src="/images/home/hero.jpg"
          alt="Ironside professional crew removing large furniture from a clean garage"
          fill
          sizes="(max-width: 768px) 100vw, 66vw"
          priority
          className="object-cover"
        />
      </div>
    </section>
  );
}
