import React from 'react';
import { Armchair, Globe, SlidersHorizontal, Briefcase } from 'lucide-react';

export default function HighlightsBar() {
  return (
    <section className="bg-white border-b border-slate-200">
      <div className="w-full px-4 md:px-8 lg:px-12 xl:px-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
        <div className="py-10 px-6 lg:px-8 flex flex-col justify-between gap-12 group hover:bg-slate-50 transition">
          <div className="flex justify-between items-start">
            <Armchair className="w-7 h-7 text-[#0b132b]" />
            <span className="text-[#e50914] font-mono font-bold text-sm">01</span>
          </div>
          <div>
            <h3 className="font-serif font-bold text-xl text-[#0b132b] mb-2">Executive Coach Travel</h3>
            <p className="text-sm text-slate-600 leading-relaxed">Comfort-focused group transportation.</p>
          </div>
        </div>

        <div className="py-10 px-6 lg:px-8 flex flex-col justify-between gap-12 group hover:bg-slate-50 transition">
          <div className="flex justify-between items-start">
            <Globe className="w-7 h-7 text-[#0b132b]" />
            <span className="text-[#e50914] font-mono font-bold text-sm">02</span>
          </div>
          <div>
            <h3 className="font-serif font-bold text-xl text-[#0b132b] mb-2">Extensive Travel Coverage</h3>
            <p className="text-sm text-slate-600 leading-relaxed">Connecting the UK, Ireland and Europe.</p>
          </div>
        </div>

        <div className="py-10 px-6 lg:px-8 flex flex-col justify-between gap-12 group hover:bg-slate-50 transition">
          <div className="flex justify-between items-start">
            <SlidersHorizontal className="w-7 h-7 text-[#0b132b]" />
            <span className="text-[#e50914] font-mono font-bold text-sm">03</span>
          </div>
          <div>
            <h3 className="font-serif font-bold text-xl text-[#0b132b] mb-2">Tailored Travel Solutions</h3>
            <p className="text-sm text-slate-600 leading-relaxed">Travel arrangements based on your requirements.</p>
          </div>
        </div>

        <div className="py-10 px-6 lg:px-8 flex flex-col justify-between gap-12 group hover:bg-slate-50 transition">
          <div className="flex justify-between items-start">
            <Briefcase className="w-7 h-7 text-[#0b132b]" />
            <span className="text-[#e50914] font-mono font-bold text-sm">04</span>
          </div>
          <div>
            <h3 className="font-serif font-bold text-xl text-[#0b132b] mb-2">Business & Private Travel</h3>
            <p className="text-sm text-slate-600 leading-relaxed">Coach hire for businesses and private groups.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
