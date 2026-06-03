import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-tertiary text-white">
      <div className="mx-auto max-w-[1280px] px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Col 1 — Brand */}
          <div className="md:col-span-4">
            <Link href="/" className="font-headline text-4xl font-black tracking-tighter">
              IRONSIDE
            </Link>
            <p className="mt-4 text-surface-variant text-sm leading-relaxed font-body">
              {siteConfig.tagline} Professional junk removal serving{" "}
              {siteConfig.serviceArea}. Fast, clean, and done right.
            </p>
          </div>

          {/* Col 2 — Connect */}
          <div className="md:col-span-2">
            <h3 className="font-headline text-sm font-bold uppercase tracking-wider text-on-tertiary-container mb-4">
              Connect
            </h3>
            <ul className="space-y-2 font-body text-sm text-surface-variant">
              <li>
                <a href={siteConfig.phoneHref} className="hover:text-white transition-colors">
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-white transition-colors">
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3 — Locations */}
          <div className="md:col-span-2">
            <h3 className="font-headline text-sm font-bold uppercase tracking-wider text-on-tertiary-container mb-4">
              Locations
            </h3>
            <ul className="space-y-2 font-body text-sm text-surface-variant">
              {siteConfig.footerLocations.map((loc) => (
                <li key={loc}>{loc}</li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Hours */}
          <div className="md:col-span-4">
            <h3 className="font-headline text-sm font-bold uppercase tracking-wider text-on-tertiary-container mb-4">
              Hours
            </h3>
            <ul className="space-y-2 font-body text-sm text-surface-variant">
              <li>{siteConfig.hours.weekday}</li>
              <li>{siteConfig.hours.sunday}</li>
            </ul>
            {siteConfig.license && (
              <p className="mt-4 text-surface-variant text-xs font-body">
                {siteConfig.license}
              </p>
            )}
            <p className="mt-2 text-surface-variant text-xs font-body">
              &copy; {year} {siteConfig.businessName}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
