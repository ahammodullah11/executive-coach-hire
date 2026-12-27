import React from 'react';
import { ChevronRight } from 'lucide-react';

export default function DestinationsSection() {
  return (
    <section id="destinations" className="py-20 bg-white">
      <div className="w-full px-4 md:px-8 lg:px-12 xl:px-16">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 mb-2">
            <span className="text-[#e50914]">05</span>
            <span className="text-slate-400">—</span>
            <span className="text-[#0b132b]">WHERE WE OPERATE</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#0b132b] mb-4">
            Connecting the UK, Ireland & Europe
          </h2>
          <p className="text-slate-600">
            From local journeys to international group travels, Travellers Globe provides coach hire solutions across a wide range of destinations.
          </p>
          <p className="text-slate-600 text-sm mt-2">
            Wherever your next journey takes you, speak to our team about your travel requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#f8fafc] rounded-xl overflow-hidden border border-slate-200 shadow-md flex flex-col">
            <div className="h-64 relative">
              <img
                src="/London eye.jpeg"
                alt="United Kingdom"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex flex-col flex-1 justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-2xl font-serif font-bold text-[#0b132b]">United Kingdom</h3>
                  <span className="text-[#e50914] text-lg leading-none">↗</span>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  Explore coach hire for business travel, organised tours and private group days out across the UK.
                </p>
              </div>
              <a href="#quote" className="inline-flex items-center gap-2 text-[#0b132b] font-bold text-sm hover:text-[#e50914] transition">
                Explore UK Coach Hire →
              </a>
            </div>
          </div>

          <div className="bg-[#f8fafc] rounded-xl overflow-hidden border border-slate-200 shadow-md flex flex-col">
            <div className="h-64 relative">
              <img
                src="/Urquhart Castle.jpeg"
                alt="Ireland"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex flex-col flex-1 justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-2xl font-serif font-bold text-[#0b132b]">Ireland</h3>
                  <span className="text-[#e50914] text-lg leading-none">↗</span>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  Discover group transportation options for organised tours, business events and private travel across Ireland.
                </p>
              </div>
              <a href="#quote" className="inline-flex items-center gap-2 text-[#0b132b] font-bold text-sm hover:text-[#e50914] transition">
                Explore Ireland Coach Hire →
              </a>
            </div>
          </div>

          <div className="bg-[#f8fafc] rounded-xl overflow-hidden border border-slate-200 shadow-md flex flex-col">
            <div className="h-64 relative">
              <img
                src="/Italy ski trip.jpeg"
                alt="Europe"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex flex-col flex-1 justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-2xl font-serif font-bold text-[#0b132b]">Europe</h3>
                  <span className="text-[#e50914] text-lg leading-none">↗</span>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  Plan international group journeys, multi-day tours and European coach travel across European destinations.
                </p>
              </div>
              <a href="#quote" className="inline-flex items-center gap-2 text-[#0b132b] font-bold text-sm hover:text-[#e50914] transition">
                Explore European Coach Hire →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
