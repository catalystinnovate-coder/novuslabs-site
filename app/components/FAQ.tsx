"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Is FinBox free?",
    a: "Yes — FinBox has a free plan with 10 documents per month. Paid plans start at R199/month.",
  },
  {
    q: "Is it built for South Africa?",
    a: "Absolutely. FinBox is built specifically for SA businesses — with SARS-compliant travel logbook, SA tax year awareness, and ZAR as the primary currency. International currencies are also supported.",
  },
  {
    q: "What accounting software does it connect to?",
    a: "FinBox integrates with QuickBooks Online, Xero, and Sage Business Cloud.",
  },
  {
    q: "When will FinBox launch?",
    a: "We're in final beta. Join the waitlist to get early access and 3 months free.",
  },
  {
    q: "Is my financial data secure?",
    a: "Yes. All data is encrypted and stored securely. We use bank-level security and are POPIA compliant.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-3">
      {faqs.map((faq, i) => (
        <div
          key={i}
          className="border border-zinc-200 rounded-2xl overflow-hidden"
        >
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="w-full flex items-center justify-between px-6 py-5 text-left cursor-pointer hover:bg-zinc-50 transition-colors"
          >
            <span className="font-semibold text-zinc-900 text-sm md:text-base pr-4">
              {faq.q}
            </span>
            <span
              className={`text-brand text-xl font-light flex-shrink-0 transition-transform duration-200 ${
                openIndex === i ? "rotate-45" : ""
              }`}
            >
              +
            </span>
          </button>
          <div
            className={`faq-content ${openIndex === i ? "open" : ""}`}
          >
            <div>
              <p className="px-6 pb-5 text-zinc-600 text-sm md:text-base leading-relaxed">
                {faq.a}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
