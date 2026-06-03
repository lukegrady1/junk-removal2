"use client";

import { ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/Container";

const faqs = [
  {
    question: "How do you price your hauls?",
    answer:
      "We price based on the volume of space your junk takes up in our truck. We offer free onsite estimates and provide a firm, all-inclusive flat price before any work begins.",
  },
  {
    question: "Are there items you can't take?",
    answer:
      "We cannot haul hazardous materials such as paint, oil, chemicals, or asbestos. For everything else\u2014from furniture to hot tubs\u2014we've got you covered.",
  },
  {
    question: "Do I need to be present?",
    answer:
      "We prefer someone to be present to confirm pricing and final satisfaction, but we can accommodate remote cleanouts with digital estimates and before/after photo documentation.",
  },
  {
    question: "Where does the junk go?",
    answer:
      "We prioritize donation and recycling. Items in good condition go to local charities, while materials like metal and wood are taken to specialized recycling centers.",
  },
  {
    question: "How soon can you come?",
    answer:
      "We often have same-day or next-day availability. Give us a call or book online to see current open slots in your area.",
  },
];

export function FAQ() {
  return (
    <section className="py-24 px-5 md:px-16">
      <Container>
        <h2 className="font-headline text-5xl mb-12 tracking-tight">
          Frequently Asked Questions
        </h2>
        <div className="flex flex-col gap-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group border-2 border-on-surface open:bg-surface-container-low"
            >
              <summary className="flex items-center justify-between cursor-pointer p-6">
                <span className="font-headline text-2xl uppercase font-bold tracking-tight">
                  {faq.question}
                </span>
                <ChevronDown className="w-6 h-6 shrink-0 transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <div className="px-6 pb-6 border-t border-on-surface/20 pt-4">
                <p className="font-body text-base text-on-surface/80 max-w-3xl">
                  {faq.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
