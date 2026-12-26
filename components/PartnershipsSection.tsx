import React from 'react';
import { ChevronRight, ArrowUpRight } from 'lucide-react';

export default function PartnershipsSection() {
  return (
    <section className="py-24 bg-[#0b132b] text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-12 flex flex-col lg:flex-row items-center gap-16">
        <div className="w-full lg:w-1/2">
          <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/10 relative">
            <img
              src="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=1000"
              alt="Partnerships London Eye"
              className="w-full h-auto object-cover transform hover:scale-105 transition duration-700"
            />
          </div>
        </div>
        <div className="w-full lg:w-1/2 flex flex-col gap-6">
          <div className="text-xs uppercase tracking-widest font-semibold flex items-center gap-2">
            <span className="text-[#e50914]">07</span>
            <span className="text-slate-500">—</span>
            <span className="text-white">BUSINESS & TRAVEL PARTNERSHIPS</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-serif font-normal leading-[1.15]">
            Let's Build a Long-Term Travel Partnership
          </h2>
          <p className="text-slate-300 text-sm leading-relaxed">
            Are you a tour operator, travel agency, destination management company or corporate organisation looking for a coach hire partner?
          </p>
          <p className="text-slate-300 text-sm leading-relaxed">
            Travellers Globe welcomes opportunities to build professional relationships with businesses that require group transportation across the UK, Ireland and Europe.
          </p>
          <p className="text-slate-300 text-sm leading-relaxed">
            From individual journeys to ongoing travel requirements, let's discuss how we can support your business.
          </p>

          <div className="border-t border-white/15 pt-6 mt-2">
            <h4 className="font-semibold text-xs mb-4 text-white uppercase tracking-widest">WHO WE WORK WITH</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-sm text-slate-300">
              <div className="flex items-center gap-2.5">
                <span className="text-[#e50914]">→</span> Tour Operators
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-[#e50914]">→</span> Travel Agencies
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-[#e50914]">→</span> Destination Management Companies
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-[#e50914]">→</span> Corporate Organisations
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-[#e50914]">→</span> Event Management Companies
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-[#e50914]">→</span> Group Travel Organisers
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="#quote"
              className="bg-[#e50914] hover:bg-[#c40711] text-white font-semibold px-8 py-4 rounded transition uppercase text-xs tracking-widest shadow"
            >
              Become a Travel Partner
            </a>
            <a
              href="#contact"
              className="border border-white/40 hover:bg-white/15 text-white font-semibold px-8 py-4 rounded transition uppercase text-xs tracking-widest"
            >
              Contact Our Team
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
