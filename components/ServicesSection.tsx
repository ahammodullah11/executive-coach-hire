import React from 'react';
import { ChevronRight } from 'lucide-react';

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
          <div className="text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 mb-2">
            <span className="text-[#e50914]">02</span>
            <span className="text-slate-400">—</span>
            <span className="text-[#0b132b]">OUR SERVICES</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#0b132b] mb-4">
            Executive Coach Hire for Every Occasion
          </h2>
          <p className="text-slate-600">
            Discover flexible group transportation solutions designed around your business, leisure and private travel needs.
          </p>
        </div>

        <div className="flex flex-col gap-12">
          {/* Service 1 */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden border border-slate-200 flex flex-col md:flex-row items-center">
            <div className="w-full md:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
              <span className="text-[#e50914] font-serif font-bold text-3xl mb-3">01</span>
              <h3 className="text-2xl font-serif font-bold text-[#0b132b] mb-4">Tour Operator Coach Hire</h3>
              <p className="text-slate-600 mb-4 leading-relaxed">
                Flexible coach hire solutions for tour operators, travel agencies and organised group tours across the UK, Ireland and Europe.
              </p>
              <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                Whether you are planning sightseeing tours, multi-day itineraries or international group journeys, speak to our team about your transportation requirements.
              </p>
              <div>
                <a href="#quote" className="inline-flex items-center gap-2 text-[#0b132b] font-semibold hover:text-[#e50914] transition text-sm">
                  Explore Tour Operator Services <ChevronRight className="w-4 h-4 text-[#e50914]" />
                </a>
              </div>
            </div>
            <div className="w-full md:w-1/2 h-80 md:h-96 relative">
              <img
                src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&q=80&w=1000"
                alt="Tour Operator Coach Hire"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Service 2 */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden border border-slate-200 flex flex-col md:flex-row-reverse items-center">
            <div className="w-full md:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
              <span className="text-[#e50914] font-serif font-bold text-3xl mb-3">02</span>
              <h3 className="text-2xl font-serif font-bold text-[#0b132b] mb-4">Corporate Coach Hire</h3>
              <p className="text-slate-600 mb-4 leading-relaxed">
                Professional group transportation for conferences, business events, corporate trips and company travel requirements.
              </p>
              <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                Keep your business travel organised with coach hire solutions tailored to your company's needs.
              </p>
              <div>
                <a href="#quote" className="inline-flex items-center gap-2 text-[#0b132b] font-semibold hover:text-[#e50914] transition text-sm">
                  Explore Corporate Services <ChevronRight className="w-4 h-4 text-[#e50914]" />
                </a>
              </div>
            </div>
            <div className="w-full md:w-1/2 h-80 md:h-96 relative">
              <img
                src="https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&q=80&w=1000"
                alt="Corporate Coach Hire"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Service 3 */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden border border-slate-200 flex flex-col md:flex-row items-center">
            <div className="w-full md:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
              <span className="text-[#e50914] font-serif font-bold text-3xl mb-3">03</span>
              <h3 className="text-2xl font-serif font-bold text-[#0b132b] mb-4">Private Coach Hire</h3>
              <p className="text-slate-600 mb-4 leading-relaxed">
                Comfortable and flexible coach hire for private events, group outings, special occasions and personal travel plans.
              </p>
              <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                From family gatherings to organised group trips, we help you explore suitable transportation options for your journey.
              </p>
              <div>
                <a href="#quote" className="inline-flex items-center gap-2 text-[#0b132b] font-semibold hover:text-[#e50914] transition text-sm">
                  Explore Private Hire <ChevronRight className="w-4 h-4 text-[#e50914]" />
                </a>
              </div>
            </div>
            <div className="w-full md:w-1/2 h-80 md:h-96 relative">
              <img
                src="https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&q=80&w=1000"
                alt="Private Coach Hire"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
