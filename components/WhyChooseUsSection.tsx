import React from 'react';
import { Armchair, ShieldCheck, Compass, SlidersHorizontal, Headphones, Users } from 'lucide-react';

export default function WhyChooseUsSection() {
  return (
    <section className="py-24 bg-[#0b132b] text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 bg-cover bg-center" style={{ backgroundImage: "url('/Port Marion (5).jpeg')" }}></div>
      <div className="w-full px-4 md:px-8 lg:px-12 xl:px-16 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 mb-3">
            <span className="text-[#e50914]">04</span>
            <span className="text-slate-500">—</span>
            <span className="text-white">WHY CHOOSE TRAVELLERS GLOBE</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-serif font-normal mb-6 leading-[1.15]">
            More Than Transport. A Better Travel Experience.
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            We understand that every journey is different. Our approach is focused on providing coach hire solutions that suit your group, destination and travel plans.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-[#121c38] border border-white/10 p-8 rounded-2xl flex flex-col gap-6 hover:bg-[#162244] transition">
            <Armchair className="w-8 h-8 text-[#e50914]" />
            <div>
              <h3 className="font-serif font-bold text-xl mb-2 text-white">Comfort-Focused Travel</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Executive coach travel with passenger comfort in mind.
              </p>
            </div>
          </div>

          <div className="bg-[#121c38] border border-white/10 p-8 rounded-2xl flex flex-col gap-6 hover:bg-[#162244] transition">
            <ShieldCheck className="w-8 h-8 text-[#e50914]" />
            <div>
              <h3 className="font-serif font-bold text-xl mb-2 text-white">Professional Service</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                A professional approach to your group transportation requirements.
              </p>
            </div>
          </div>

          <div className="bg-[#121c38] border border-white/10 p-8 rounded-2xl flex flex-col gap-6 hover:bg-[#162244] transition">
            <Compass className="w-8 h-8 text-[#e50914]" />
            <div>
              <h3 className="font-serif font-bold text-xl mb-2 text-white">Extensive Travel Coverage</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Coach hire across the UK, Ireland and Europe.
              </p>
            </div>
          </div>

          <div className="bg-[#121c38] border border-white/10 p-8 rounded-2xl flex flex-col gap-6 hover:bg-[#162244] transition">
            <SlidersHorizontal className="w-8 h-8 text-[#e50914]" />
            <div>
              <h3 className="font-serif font-bold text-xl mb-2 text-white">Flexible Journey Planning</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Travel solutions tailored to your itinerary and group needs.
              </p>
            </div>
          </div>

          <div className="bg-[#121c38] border border-white/10 p-8 rounded-2xl flex flex-col gap-6 hover:bg-[#162244] transition">
            <Headphones className="w-8 h-8 text-[#e50914]" />
            <div>
              <h3 className="font-serif font-bold text-xl mb-2 text-white">Personalised Support</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Discuss your travel requirements directly with our team.
              </p>
            </div>
          </div>

          <div className="bg-[#121c38] border border-white/10 p-8 rounded-2xl flex flex-col gap-6 hover:bg-[#162244] transition">
            <Users className="w-8 h-8 text-[#e50914]" />
            <div>
              <h3 className="font-serif font-bold text-xl mb-2 text-white">Travel for Every Group</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Transportation solutions for businesses, tour operators and private customers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
