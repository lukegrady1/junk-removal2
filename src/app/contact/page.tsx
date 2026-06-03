import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${siteConfig.businessName} for a free estimate. Professional junk removal serving ${siteConfig.serviceArea}. Heavy lifting, clean spaces, and transparent pricing.`,
};

const contactItems = [
  {
    icon: Phone,
    label: "Phone",
    value: siteConfig.phone,
    href: siteConfig.phoneHref,
    isHeadline: true,
  },
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    isHeadline: false,
  },
  {
    icon: MapPin,
    label: "Base of Operations",
    value: siteConfig.address.full,
    sublabel: `Serving ${siteConfig.serviceArea}`,
    isHeadline: false,
  },
  {
    icon: Clock,
    label: "Hours",
    value: siteConfig.hours.weekday,
    sublabel: siteConfig.hours.sunday,
    sublabelItalic: true,
    isHeadline: false,
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Page Header */}
      <section className="pt-32 pb-8 px-6 max-w-7xl mx-auto">
        <h1 className="font-headline text-6xl uppercase">GET IN TOUCH</h1>
        <div className="h-1 w-24 bg-primary mt-4" />
        <p className="text-secondary max-w-2xl mt-8">
          Heavy lifting, clean spaces, and transparent pricing. Reach out today
          for a free estimate or to schedule your junk removal in Worcester and
          Central MA.
        </p>
      </section>

      {/* Contact Grid */}
      <section className="px-6 max-w-7xl mx-auto pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          {/* Right: Contact Details + Map */}
          <div className="lg:col-span-5 space-y-8">
            {/* Contact Details Card */}
            <div className="bg-tertiary-container p-10 text-white">
              <h2 className="font-headline text-3xl mb-8 border-b-2 border-on-tertiary-container pb-4 uppercase">
                LOGISTICS
              </h2>

              <div className="space-y-8">
                {contactItems.map((item) => {
                  const Icon = item.icon;
                  const content = (
                    <div className="flex items-start gap-4">
                      <Icon className="w-6 h-6 text-primary-fixed-dim shrink-0 mt-1" />
                      <div>
                        <p className="uppercase font-bold text-sm text-tertiary-fixed-dim">
                          {item.label}
                        </p>
                        <p
                          className={
                            item.isHeadline
                              ? "font-headline text-2xl"
                              : "text-lg"
                          }
                        >
                          {item.value}
                        </p>
                        {item.sublabel && (
                          <p
                            className={
                              item.sublabelItalic
                                ? "text-sm text-tertiary-fixed-dim italic"
                                : "text-sm text-tertiary-fixed-dim"
                            }
                          >
                            {item.sublabel}
                          </p>
                        )}
                      </div>
                    </div>
                  );

                  if (item.href) {
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        className="block hover:opacity-80 transition-opacity"
                      >
                        {content}
                      </a>
                    );
                  }

                  return <div key={item.label}>{content}</div>;
                })}
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="relative aspect-square bg-surface-container-highest border-2 border-[#1c1b1b] grayscale overflow-hidden">
              <Image
                src="/images/contact/map.jpg"
                alt="Map of Worcester, MA service area"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover opacity-60"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="bg-on-surface text-white px-6 py-4 border-2 border-primary font-headline text-2xl">
                  WORCESTER, MA
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-primary py-20 border-y-4 border-on-surface text-center px-6">
        <h2 className="font-headline text-5xl text-white uppercase max-w-4xl mx-auto">
          NO HIDDEN FEES. JUST RESULTS.
        </h2>
        <p className="text-on-primary-container max-w-xl mx-auto mt-6">
          We price by volume, not by hour. You only pay for the space you use in
          our heavy-duty trucks.
        </p>
        <Link
          href="#contact-form"
          className="inline-block mt-8 bg-on-surface text-white px-12 py-5 font-headline text-2xl tracking-tighter uppercase rounded-none hover:opacity-90 transition-opacity"
        >
          GET FREE QUOTE
        </Link>
      </section>
    </>
  );
}
