import React from 'react';
import { Star } from 'lucide-react';

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-white">
      <div className="w-full px-4 md:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div className="flex flex-col gap-2">
            <div className="text-xs uppercase tracking-widest font-semibold flex items-center gap-2">
              <span className="text-[#e50914]">08</span>
              <span className="text-slate-400">—</span>
              <span className="text-[#0b132b]">CUSTOMER EXPERIENCES</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-serif font-normal text-[#0b132b]">
              What Our Customers Say
            </h2>
          </div>
          <p className="max-w-xl text-slate-600 text-sm leading-relaxed">
            Discover what our customers have to say about their travel experiences with Travellers Globe.
          </p>
        </div>

        {/* Main Testimonial Box */}
        <div className="bg-[#f8fafc] border border-slate-200/80 rounded-3xl p-8 lg:p-14 shadow-sm mb-12">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="flex items-start gap-4">
              <span className="text-[#e50914] text-6xl font-serif leading-none">“</span>
              <div>
                <blockquote className="text-xl md:text-2xl font-serif text-[#0b132b] italic leading-relaxed mb-4">
                  [Featured customer review — to be added once genuine reviews are collected]
                </blockquote>
                <span className="text-xs text-slate-500 uppercase tracking-widest font-semibold block">
                  [Customer Name] • [Service Type] • Source: Google Reviews
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1 text-amber-500 shrink-0">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>
          </div>
        </div>

        {/* 3 Smaller Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[1, 2, 3].map((item) => (
            <div key={item} className="bg-[#f8fafc] border border-slate-200/80 rounded-2xl p-6 flex flex-col justify-between gap-6">
              <div className="flex items-center gap-1 text-slate-300">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-xs text-slate-600 italic leading-relaxed">
                [Genuine customer review will appear here once collected — e.g. via Google Reviews integration. No fictional reviews or ratings are shown.]
              </p>
              <span className="text-xs font-semibold text-[#0b132b] block">
                [Customer Name] — [Service Type]
              </span>
            </div>
          ))}
        </div>

        {/* Bottom CTA Buttons and Note */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6 border-t border-slate-200">
          <div className="flex items-center gap-4">
            <button className="bg-[#0b132b] hover:bg-[#162244] text-white font-semibold px-8 py-3.5 rounded transition uppercase text-xs tracking-widest shadow">
              View All Reviews →
            </button>
            <button className="border border-slate-300 hover:bg-slate-100 text-[#0b132b] font-semibold px-8 py-3.5 rounded transition uppercase text-xs tracking-widest">
              Leave a Review
            </button>
          </div>
          <span className="text-xs text-slate-400 italic">Space reserved for Google Reviews integration.</span>
        </div>
      </div>
    </section>
  );
}
