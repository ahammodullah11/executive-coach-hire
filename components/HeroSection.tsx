import React from 'react';
import { ChevronRight, ArrowUpRight } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative bg-[#0b132b] text-white overflow-hidden min-h-[95vh] flex flex-col justify-between pt-28 pb-0">
      <div className="absolute inset-0 opacity-45 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=2000')" }}></div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#0b132b]/90 via-[#0b132b]/60 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 md:px-12 relative z-10 w-full flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end w-full pb-16">
          <div className="lg:col-span-8 flex flex-col items-start gap-6">
            <span className="text-white text-xs font-medium uppercase tracking-widest">
              WELCOME TO TRAVELLERS GLOBE
            </span>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-normal tracking-tight leading-[1.1]">
              Executive <br />Coach Hire
            </h1>
            <p className="text-base sm:text-lg text-slate-200 max-w-xl font-light leading-relaxed">
              Professional coach hire for tour operators, corporate clients and private groups across the UK, Ireland and Europe. Travel with comfort, convenience and confidence, wherever your journey takes you.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#quote"
                className="bg-[#e50914] hover:bg-[#c40711] text-white font-semibold px-8 py-4 rounded shadow-lg transition uppercase text-xs tracking-widest flex items-center gap-2"
              >
                Request a Quote <ChevronRight className="w-4 h-4" />
              </a>
              <a
                href="#services"
                className="border border-white/40 hover:bg-white/15 text-white font-semibold px-8 py-4 rounded transition uppercase text-xs tracking-widest"
              >
                Explore Our Services
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-end lg:items-end">
            <div className="flex flex-col gap-6 text-left lg:border-l border-white/20 lg:pl-8">
              <a href="#destinations" className="group flex items-center justify-start gap-3 text-white hover:text-[#e50914] transition">
                <span className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center group-hover:border-[#e50914] group-hover:bg-[#e50914] transition">
                  <ArrowUpRight className="w-4 h-4 text-[#e50914] group-hover:text-white transition" />
                </span>
                <span className="font-serif text-lg tracking-wide">United Kingdom</span>
              </a>
              <a href="#destinations" className="group flex items-center justify-start gap-3 text-white hover:text-[#e50914] transition">
                <span className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center group-hover:border-[#e50914] group-hover:bg-[#e50914] transition">
                  <ArrowUpRight className="w-4 h-4 text-[#e50914] group-hover:text-white transition" />
                </span>
                <span className="font-serif text-lg tracking-wide">Ireland</span>
              </a>
              <a href="#destinations" className="group flex items-center justify-start gap-3 text-white hover:text-[#e50914] transition">
                <span className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center group-hover:border-[#e50914] group-hover:bg-[#e50914] transition">
                  <ArrowUpRight className="w-4 h-4 text-[#e50914] group-hover:text-white transition" />
                </span>
                <span className="font-serif text-lg tracking-wide">Europe</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#e50914] text-white relative z-10 w-full py-4 px-4 md:px-12 flex flex-col sm:flex-row justify-between items-center text-xs uppercase tracking-wider">
        <span>Professional Service • Seamless Journeys</span>
        <a href="#about" className="hover:underline transition mt-1 sm:mt-0 flex items-center gap-1 font-semibold">
          Scroll to explore ↓
        </a>
      </div>
    </section>
  );
}
