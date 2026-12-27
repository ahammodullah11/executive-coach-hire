import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="w-full px-4 md:px-8 lg:px-12 xl:px-16">
        {/* Top Row: 2-column grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Section Label */}
          <div className="lg:col-span-3 flex flex-col gap-2">
            <div className="text-xs uppercase tracking-widest font-semibold flex items-center gap-2">
              <span className="text-[#e50914]">01</span>
              <span className="text-slate-400">—</span>
              <span className="text-[#0b132b]">ABOUT TRAVELLERS GLOBE</span>
            </div>
            <div className="w-12 h-[1px] bg-slate-300 mt-1"></div>
          </div>

          {/* Right Column: Heading & 2-column text grid */}
          <div className="lg:col-span-9 flex flex-col gap-8 w-full max-w-none">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal text-[#0b132b] leading-[1.15]">
              Your Travel Partner for Every Journey
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 text-sm leading-relaxed w-full">
              {/* Left text column */}
              <div className="flex flex-col gap-6 w-full">
                <p className="text-[#0b132b] font-medium text-base">
                  At Travellers Globe, we provide executive coach hire solutions for businesses, tour operators and private groups travelling across the UK, Ireland and Europe.
                </p>
                <div>
                  <a
                    href="#services"
                    className="inline-flex items-center gap-2 text-[#0b132b] font-bold hover:text-[#e50914] transition text-sm group"
                  >
                    More About Us <ArrowRight className="w-4 h-4 text-[#e50914] transform group-hover:translate-x-1 transition" />
                  </a>
                </div>
              </div>

              {/* Right text column */}
              <div className="flex flex-col gap-6 text-slate-500 font-light w-full">
                <p>
                  Whether you are organising a multi-day tour, planning a corporate event or arranging transport for a private occasion, our approach is centred on your group's travel requirements.
                </p>
                <p>
                  From the initial enquiry to journey planning, we aim to make group transportation straightforward, comfortable and convenient.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: Full-width Image & Caption */}
        <div className="mt-12 md:mt-16 w-full">
          <div className="w-full overflow-hidden">
            <img
              src="/car.png"
              alt="Travellers Globe Executive Coach"
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="flex justify-between items-center text-xs text-slate-500 mt-3 px-1">
            <span>Executive coach travel — UK, Ireland & Europe</span>
            <span>Fig. 01</span>
          </div>
        </div>
      </div>
    </section>
  );
}
