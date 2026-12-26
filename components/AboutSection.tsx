import React from 'react';
import { ChevronRight } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2 flex flex-col gap-6">
            <div className="text-xs uppercase tracking-widest font-semibold flex items-center gap-2">
              <span className="text-[#e50914]">01</span>
              <span className="text-slate-400">—</span>
              <span className="text-[#0b132b]">ABOUT TRAVELLERS GLOBE</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-serif font-normal text-[#0b132b] leading-[1.15]">
              Your Travel Partner for Every Journey
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-slate-600 text-sm leading-relaxed pt-2">
              <p>
                At Travellers Globe, we provide executive coach hire solutions for businesses, tour operators and private groups travelling across the UK, Ireland and Europe.
              </p>
              <p>
                Whether you are organising a multi-day tour, planning a corporate event or arranging transport for a private occasion, our approach is centred on your group's travel requirements.
              </p>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed">
              From the initial enquiry to journey planning, we aim to make group transportation straightforward, comfortable and convenient.
            </p>
            <div className="pt-2">
              <a href="#services" className="inline-flex items-center gap-2 text-[#0b132b] font-bold hover:text-[#e50914] transition text-sm">
                More About Us <ChevronRight className="w-4 h-4 text-[#e50914]" />
              </a>
            </div>
          </div>
          <div className="w-full lg:w-1/2">
            <div className="rounded-xl overflow-hidden shadow-2xl border border-slate-200">
              <img
                src="https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&q=80&w=1200"
                alt="Travellers Globe Executive Coach"
                className="w-full h-auto object-cover transform hover:scale-105 transition duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
