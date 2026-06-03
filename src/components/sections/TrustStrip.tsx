import { siteConfig } from "@/lib/site-config";

export function TrustStrip() {
  return (
    <section className="bg-tertiary text-white py-6">
      <div className="max-w-[1280px] mx-auto px-5 md:px-16 flex flex-wrap justify-between gap-4">
        <span className="uppercase font-bold text-sm tracking-widest">
          <span className="text-oxblood">&#9733; &#9733; &#9733; &#9733; &#9733;</span>{" "}
          {siteConfig.stats.rating} stars
        </span>
        <span className="uppercase font-bold text-sm tracking-widest">
          Hauling since 2011
        </span>
        <span className="uppercase font-bold text-sm tracking-widest">
          Licensed and insured
        </span>
        <span className="uppercase font-bold text-sm tracking-widest">
          Flat upfront pricing
        </span>
      </div>
    </section>
  );
}
