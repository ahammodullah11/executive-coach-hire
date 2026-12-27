'use client';

import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export default function FaqSection() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0); // First FAQ open by default like the reference image

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const faqs = [
    {
      q: "What areas does Travellers Globe cover?",
      a: "We provide coach hire solutions across the UK, Ireland and Europe. Contact our team to discuss your specific route and destination."
    },
    {
      q: "Do you provide coach hire for corporate events?",
      a: "Yes, we provide professional group transportation for conferences, corporate trips, business events and company travel requirements."
    },
    {
      q: "What types of coach hire services do you offer?",
      a: "We offer Tour Operator coach hire, Corporate coach hire and Private coach hire tailored to group sizes from 16 to 61 seats."
    },
    {
      q: "Can travel agencies and tour operators work with Travellers Globe?",
      a: "Absolutely. We build long-term partnerships with tour operators, travel agencies, and destination management companies."
    },
    {
      q: "How can I request a coach hire quote?",
      a: "You can easily request a quote online using our quote request form above, or contact our team directly via phone or email."
    },
    {
      q: "How much does executive coach hire cost?",
      a: "Costs vary depending on journey distance, duration, passenger count, and specific itinerary requirements. Request a quote for a tailored price."
    },
    {
      q: "Can I arrange coach hire for a multi-day tour?",
      a: "Yes, we specialise in multi-day tours and international group journeys across the UK, Ireland and Europe."
    },
    {
      q: "How far in advance should I request a quote?",
      a: "We recommend requesting a quote as early as possible, especially for peak travel seasons and multi-day European tours."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="w-full px-4 md:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div className="flex flex-col gap-2">
            <div className="text-xs uppercase tracking-widest font-semibold flex items-center gap-2">
              <span className="text-[#e50914]">10</span>
              <span className="text-slate-400">—</span>
              <span className="text-[#0b132b]">FREQUENTLY ASKED QUESTIONS</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-serif font-normal text-[#0b132b]">
              Everything You Need to Know
            </h2>
          </div>
          <p className="max-w-xl text-slate-600 text-sm leading-relaxed">
            Find answers to common questions about our executive coach hire services and group travel arrangements.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-0 border-t border-slate-200">
          {faqs.map((faq, index) => (
            <div
              key={index}
              onClick={() => toggleFaq(index)}
              className="py-6 border-b border-slate-200 cursor-pointer group transition"
            >
              <div className="flex justify-between items-center gap-4">
                <h3 className="font-serif font-bold text-base md:text-lg text-[#0b132b] group-hover:text-[#e50914] transition">
                  {faq.q}
                </h3>
                <span className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition ${activeFaq === index ? 'bg-[#0b132b] text-white' : 'bg-slate-100 text-[#0b132b]'}`}>
                  {activeFaq === index ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </span>
              </div>
              {activeFaq === index && (
                <p className="text-slate-600 text-sm mt-4 leading-relaxed pr-8 animate-fadeIn">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
