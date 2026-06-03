import Image from "next/image";
import Link from "next/link";

const services = [
  {
    title: "Furniture and appliance removal",
    image: "/images/home/appliance-removal.jpg",
    alt: "Furniture and appliance removal service",
  },
  {
    title: "Garage and attic clear-outs",
    image: "/images/home/garage-clearout.jpg",
    alt: "Garage and attic clear-out service",
  },
  {
    title: "Construction and demo debris",
    image: "/images/home/debris-removal.jpg",
    alt: "Construction and demo debris removal",
  },
];

export function ServicesOverview() {
  return (
    <section>
      {/* Top row: full-width estate cleanout card */}
      <div className="group hard-border-b">
        <Link href="/services" className="grid md:grid-cols-2">
          <div className="p-12 lg:p-16 flex flex-col justify-center">
            <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Whole-home and estate cleanouts
            </h2>
            <p className="text-lg text-on-surface/70">
              From single rooms to entire estates, we handle the heavy lifting
              so you don&apos;t have to. Our crew works efficiently to clear
              every last item, leaving the space broom-clean and ready for
              whatever comes next.
            </p>
          </div>
          <div className="relative h-[300px] md:h-[400px] overflow-hidden">
            <Image
              src="/images/home/estate-cleanout.jpg"
              alt="Whole-home and estate cleanout service"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </Link>
      </div>

      {/* Bottom row: 3 service cards */}
      <div className="grid md:grid-cols-3 hard-border-b">
        {services.map((service, i) => (
          <Link
            key={service.title}
            href="/services"
            className={`group flex flex-col ${i < services.length - 1 ? "md:border-r-2 md:border-on-surface" : ""}`}
          >
            <div className="relative h-[250px] overflow-hidden">
              <Image
                src={service.image}
                alt={service.alt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-8">
              <h3 className="font-headline text-xl font-bold tracking-tight">
                {service.title}
              </h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
