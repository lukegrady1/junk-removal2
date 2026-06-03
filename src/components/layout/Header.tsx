"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/lib/site-config";
import MobileNav from "./MobileNav";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-surface border-b-2 border-on-surface">
        <div className="mx-auto h-full max-w-[1280px] px-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="font-headline text-2xl font-extrabold tracking-tighter text-on-surface">
            IRONSIDE
          </Link>

          {/* Desktop nav — center */}
          <nav className="hidden md:flex items-center gap-6">
            {siteConfig.nav.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "uppercase font-bold text-sm tracking-[0.05em] font-body transition-colors",
                    isActive
                      ? "text-primary border-b-2 border-primary"
                      : "text-on-surface hover:text-primary"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-4">
            {/* Phone — hidden below lg */}
            <a
              href={siteConfig.phoneHref}
              className="hidden lg:inline-block text-primary font-bold text-sm font-body"
            >
              {siteConfig.phone}
            </a>

            {/* CTA button */}
            <Link
              href="/contact"
              className="hidden sm:inline-block bg-primary text-white px-6 py-3 uppercase tracking-wider text-sm font-bold font-body"
            >
              Book your haul
            </Link>

            {/* Mobile hamburger */}
            <button
              type="button"
              className="md:hidden text-on-surface"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile nav overlay */}
      <MobileNav isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
