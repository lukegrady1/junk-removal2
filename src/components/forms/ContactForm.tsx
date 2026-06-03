"use client";

import { useState, FormEvent } from "react";
import { cn } from "@/lib/cn";

const inputBase =
  "w-full bg-surface border-2 border-[#1c1b1b] p-4 focus:border-primary outline-none transition-colors rounded-none";

const services = [
  "Full-Service Junk Removal",
  "Dumpster Rental",
  "Estate Cleanout",
  "Demolition Services",
  "Commercial Hauling",
];

function Label({
  htmlFor,
  focused,
  children,
}: {
  htmlFor: string;
  focused: boolean;
  children: React.ReactNode;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className={cn(
        "block uppercase font-bold text-sm tracking-[0.05em] mb-2 transition-colors",
        focused ? "text-primary" : "text-on-surface-variant"
      )}
    >
      {children}
    </label>
  );
}

export function ContactForm() {
  const [focusedField, setFocusedField] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" id="contact-form">
      {/* Row 1: Name + Phone */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="name" focused={focusedField === "name"}>
            Name
          </Label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Full Name"
            className={inputBase}
            onFocus={() => setFocusedField("name")}
            onBlur={() => setFocusedField(null)}
          />
        </div>
        <div>
          <Label htmlFor="phone" focused={focusedField === "phone"}>
            Phone
          </Label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="(508) 000-0000"
            className={inputBase}
            onFocus={() => setFocusedField("phone")}
            onBlur={() => setFocusedField(null)}
          />
        </div>
      </div>

      {/* Row 2: Email + Service Needed */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="email" focused={focusedField === "email"}>
            Email
          </Label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="email@address.com"
            className={inputBase}
            onFocus={() => setFocusedField("email")}
            onBlur={() => setFocusedField(null)}
          />
        </div>
        <div>
          <Label htmlFor="service" focused={focusedField === "service"}>
            Service Needed
          </Label>
          <select
            id="service"
            name="service"
            className={cn(inputBase, "appearance-none")}
            defaultValue=""
            onFocus={() => setFocusedField("service")}
            onBlur={() => setFocusedField(null)}
          >
            <option value="" disabled>
              Select a service
            </option>
            {services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Row 3: Message */}
      <div>
        <Label htmlFor="message" focused={focusedField === "message"}>
          Message
        </Label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Describe what you need hauled..."
          className={inputBase}
          onFocus={() => setFocusedField("message")}
          onBlur={() => setFocusedField(null)}
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="bg-primary text-white w-full md:w-auto px-12 py-5 font-headline text-2xl uppercase tracking-tighter rounded-none border-0 hover:opacity-90 transition-opacity"
      >
        Book your haul
      </button>
    </form>
  );
}
