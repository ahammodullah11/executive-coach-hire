import React from 'react';
import { MessageSquareText, FileText, CheckCircle2, Smile } from 'lucide-react';

export default function BookingProcessSection() {
  return (
    <section className="py-24 bg-white border-y border-slate-200">
      <div className="w-full px-4 md:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div className="flex flex-col gap-2">
            <div className="text-xs uppercase tracking-widest font-semibold flex items-center gap-2">
              <span className="text-[#e50914]">06</span>
              <span className="text-slate-400">—</span>
              <span className="text-[#0b132b]">SIMPLE BOOKING PROCESS</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-serif font-normal text-[#0b132b]">
              Your Next Journey Starts Here
            </h2>
          </div>
          <p className="max-w-xl text-slate-600 text-sm leading-relaxed">
            Arranging your coach hire is simple. Tell us about your journey, and let our team guide you through the next steps.
          </p>
        </div>

        {/* Timeline Line with Red Dots */}
        <div className="hidden lg:block relative mb-8">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 -translate-y-1/2 z-0"></div>
          <div className="grid grid-cols-4 gap-8 relative z-10">
            <div className="flex items-center"><span className="w-3 h-3 rounded-full bg-[#e50914] ring-4 ring-white"></span></div>
            <div className="flex items-center"><span className="w-3 h-3 rounded-full bg-[#e50914] ring-4 ring-white"></span></div>
            <div className="flex items-center"><span className="w-3 h-3 rounded-full bg-[#e50914] ring-4 ring-white"></span></div>
            <div className="flex items-center"><span className="w-3 h-3 rounded-full bg-[#e50914] ring-4 ring-white"></span></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          <div className="bg-[#f8fafc] p-8 rounded-2xl border border-slate-200/80 flex flex-col justify-between gap-12 hover:shadow-lg transition">
            <div className="flex items-start gap-4">
              <span className="text-4xl md:text-5xl font-serif font-normal text-[#0b132b]">01</span>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-[#e50914] font-semibold text-sm">
                <MessageSquareText className="w-4 h-4" /> Tell Us About Your Journey
              </div>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Share your travel dates, destinations, group size and journey requirements.
              </p>
            </div>
          </div>

          <div className="bg-[#f8fafc] p-8 rounded-2xl border border-slate-200/80 flex flex-col justify-between gap-12 hover:shadow-lg transition">
            <div className="flex items-start gap-4">
              <span className="text-4xl md:text-5xl font-serif font-normal text-[#0b132b]">02</span>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-[#e50914] font-semibold text-sm">
                <FileText className="w-4 h-4" /> Receive Your Quote
              </div>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Our team reviews your requirements and provides a tailored coach hire quotation.
              </p>
            </div>
          </div>

          <div className="bg-[#f8fafc] p-8 rounded-2xl border border-slate-200/80 flex flex-col justify-between gap-12 hover:shadow-lg transition">
            <div className="flex items-start gap-4">
              <span className="text-4xl md:text-5xl font-serif font-normal text-[#0b132b]">03</span>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-[#e50914] font-semibold text-sm">
                <CheckCircle2 className="w-4 h-4" /> Confirm Your Booking
              </div>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Review your quotation and confirm your travel arrangements with our team.
              </p>
            </div>
          </div>

          <div className="bg-[#f8fafc] p-8 rounded-2xl border border-slate-200/80 flex flex-col justify-between gap-12 hover:shadow-lg transition">
            <div className="flex items-start gap-4">
              <span className="text-4xl md:text-5xl font-serif font-normal text-[#0b132b]">04</span>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-[#e50914] font-semibold text-sm">
                <Smile className="w-4 h-4" /> Enjoy Your Journey
              </div>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Get ready for your planned group travel experience.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex justify-start">
          <a
            href="#quote"
            className="bg-[#e50914] hover:bg-[#c40711] text-white font-semibold px-8 py-4 rounded transition uppercase text-xs tracking-widest shadow"
          >
            Request a Quote →
          </a>
        </div>
      </div>
    </section>
  );
}
