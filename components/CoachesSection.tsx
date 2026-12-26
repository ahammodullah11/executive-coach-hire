import React from 'react';
import { Users, Zap, Wifi, ShieldCheck } from 'lucide-react';

export default function CoachesSection() {
  return (
    <section id="coaches" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-12">
        {/* Top Header Row like reference image 2 */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div className="flex flex-col gap-2">
            <div className="text-xs uppercase tracking-widest font-semibold flex items-center gap-2">
              <span className="text-[#e50914]">03</span>
              <span className="text-slate-400">—</span>
              <span className="text-[#0b132b]">OUR COACHES</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-serif font-normal text-[#0b132b]">
              Travel in Comfort and Style
            </h2>
          </div>
          <div className="max-w-xl text-slate-600 text-sm leading-relaxed flex flex-col gap-2">
            <p>Discover executive coach travel designed to make group journeys comfortable and enjoyable.</p>
            <p>Whether you are planning a short-distance transfer or a multi-day European journey, let us help you find a coach hire solution suited to your group's requirements.</p>
          </div>
        </div>

        {/* Main Content Row: Images on left, Card on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Images Gallery */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="rounded-xl overflow-hidden shadow-lg h-80 sm:h-96 w-full">
              <img
                src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=1200"
                alt="Coach Interior"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl overflow-hidden shadow-md h-40 sm:h-48">
                <img
                  src="https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&q=80&w=600"
                  alt="Coach Exterior"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden shadow-md h-40 sm:h-48">
                <img
                  src="https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&q=80&w=600"
                  alt="Coach Fleet"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <span className="text-xs text-slate-500 italic mt-1">Additional facilities to be confirmed by Travellers Globe.</span>
          </div>

          {/* Coach Spec Card */}
          <div className="lg:col-span-5 bg-[#0b132b] text-white rounded-xl shadow-2xl p-8 border border-white/10">
            <div className="border-b border-white/10 pb-6 mb-6">
              <span className="text-xs text-[#e50914] font-semibold uppercase tracking-wider">Coach Type</span>
              <h3 className="text-3xl font-serif font-bold mt-1">Executive Coach</h3>
              <p className="text-slate-400 text-sm mt-1">Executive coaches from 16 to 61 seats</p>
            </div>

            <div className="flex flex-col gap-4 text-sm">
              <div className="flex justify-between items-center py-3 border-b border-white/10">
                <span className="flex items-center gap-2 text-slate-300">
                  <Users className="w-4 h-4 text-[#e50914]" /> Passenger Capacity
                </span>
                <span className="font-semibold">16 – 61 seats</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-white/10">
                <span className="flex items-center gap-2 text-slate-300">
                  <Zap className="w-4 h-4 text-[#e50914]" /> Air Conditioning
                </span>
                <span className="font-semibold">Fully air-conditioned</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-white/10">
                <span className="flex items-center gap-2 text-slate-300">
                  <Wifi className="w-4 h-4 text-[#e50914]" /> Wi-Fi Availability
                </span>
                <span className="font-semibold">Yes</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-white/10">
                <span className="flex items-center gap-2 text-slate-300">
                  <Zap className="w-4 h-4 text-[#e50914]" /> USB Charging
                </span>
                <span className="font-semibold">Yes</span>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="flex items-center gap-2 text-slate-300">
                  <ShieldCheck className="w-4 h-4 text-[#e50914]" /> Additional Facilities
                </span>
                <span className="font-semibold text-xs bg-white/10 px-2.5 py-1 rounded">[To be confirmed]</span>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a
                href="#quote"
                className="flex-1 bg-[#e50914] hover:bg-[#c40711] text-white font-semibold py-3.5 px-6 rounded text-center transition uppercase text-xs tracking-wider shadow"
              >
                Request a Quote
              </a>
              <a
                href="#coaches"
                className="flex-1 border border-white/35 hover:bg-white/15 text-white font-semibold py-3.5 px-6 rounded text-center transition uppercase text-xs tracking-wider"
              >
                Explore Our Coaches
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
