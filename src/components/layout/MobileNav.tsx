"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/lib/site-config";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileNav({ isOpen, onClose }: MobileNavProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "tween", duration: 0.3 }}
          className="fixed inset-0 z-40 bg-surface flex flex-col"
        >
          {/* Close button */}
          <div className="flex justify-end p-4">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="text-on-surface"
            >
              <X size={28} />
            </button>
          </div>

          {/* Nav links — vertically centered */}
          <nav className="flex-1 flex flex-col items-center justify-center gap-6">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="font-headline text-2xl font-bold tracking-tight text-on-surface uppercase"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Bottom section — contact info + CTA */}
          <div className="flex flex-col items-center gap-4 pb-10 px-6">
            <a
              href={siteConfig.phoneHref}
              className="text-primary font-bold text-sm font-body"
            >
              {siteConfig.phone}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-on-surface-variant text-sm font-body"
            >
              {siteConfig.email}
            </a>
            <Link
              href="/contact"
              onClick={onClose}
              className="bg-primary text-white px-8 py-3 uppercase tracking-wider text-sm font-bold font-body w-full text-center"
            >
              Book your haul
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
