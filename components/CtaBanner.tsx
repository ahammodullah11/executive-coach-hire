import React from 'react';

export default function CtaBanner() {
  return (
    <section className="relative py-24 bg-[#0b132b] text-white overflow-hidden text-center">
      <div className="absolute inset-0 opacity-35 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=2000')" }}></div>
      <div className="absolute inset-0 bg-[#0b132b]/85"></div>
      <div className="max-w-4xl mx-auto px-4 relative z-10 flex flex-col items-center gap-6">
        <h2 className="text-3xl md:text-5xl font-serif font-bold">
          Ready to Plan Your Next Journey?
        </h2>
        <p className="text-slate-300 max-w-xl text-base leading-relaxed">
          Whether you're organising a tour, corporate event or private group trip, let's discuss your coach hire requirements.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <a
            href="#quote"
            className="bg-[#e50914] hover:bg-[#c40711] text-white font-semibold px-8 py-4 rounded transition uppercase text-xs tracking-widest shadow-lg"
          >
            Request a Quote
          </a>
          <a
            href="#contact"
            className="border border-white/35 hover:bg-white/15 text-white font-semibold px-8 py-4 rounded transition uppercase text-xs tracking-widest"
          >
            Contact Our Team
          </a>
        </div>
        <span className="text-xs text-slate-400 mt-2 uppercase tracking-widest">Professional Service. Seamless Journeys. Travel with Travellers Globe.</span>
      </div>
    </section>
  );
}
