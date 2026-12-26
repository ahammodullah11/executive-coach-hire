import React from 'react';
import { Phone, Mail, MapPin, Globe, Share2, MessageCircle, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <>
      {/* Ready to Plan Your Next Journey CTA Banner */}
      <section className="relative py-28 bg-[#0b132b] text-white overflow-hidden text-center">
        <div className="absolute inset-0 opacity-40 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=2000')" }}></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b132b] via-[#0b132b]/80 to-[#0b132b]/60"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 flex flex-col items-center gap-6">
          <h2 className="text-3xl sm:text-5xl font-serif font-normal leading-tight">
            Ready to Plan Your Next Journey?
          </h2>
          <p className="text-slate-300 max-w-xl text-sm sm:text-base leading-relaxed">
            Whether you're organising a tour, corporate event or private group trip, let's discuss your coach hire requirements.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <a
              href="#quote"
              className="bg-[#e50914] hover:bg-[#c40711] text-white font-semibold px-8 py-4 rounded transition uppercase text-xs tracking-widest shadow-lg flex items-center gap-2"
            >
              Request a Quote →
            </a>
            <a
              href="#contact"
              className="border border-white/40 hover:bg-white/15 text-white font-semibold px-8 py-4 rounded transition uppercase text-xs tracking-widest"
            >
              Contact Our Team
            </a>
          </div>
          <span className="text-xs text-slate-300 mt-4 uppercase tracking-widest font-medium">
            PROFESSIONAL SERVICE. SEAMLESS JOURNEYS. TRAVEL WITH TRAVELLERS GLOBE.
          </span>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-[#0b132b] text-slate-400 text-sm border-t border-white/10 pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 md:px-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-1 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <span className="text-[#e50914] font-bold text-3xl font-serif tracking-tighter">🛞</span>
              <span className="font-serif font-bold text-lg tracking-wider uppercase text-white">
                TRAVELLERS GLOBE
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Executive coach hire for tour operators, corporate clients and private groups across the UK, Ireland and Europe.
            </p>
            <span className="text-xs text-slate-300 font-medium">Professional Service. Seamless Journeys.</span>
            
            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2 text-slate-300">
              <a href="#" className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition"><Globe className="w-3.5 h-3.5" /></a>
              <a href="#" className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition"><Share2 className="w-3.5 h-3.5" /></a>
              <a href="#" className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition"><MessageCircle className="w-3.5 h-3.5" /></a>
              <a href="#" className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition"><ExternalLink className="w-3.5 h-3.5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white text-xs uppercase tracking-widest mb-4">Quick Links</h4>
            <ul className="flex flex-col gap-2.5 text-xs">
              <li><a href="#" className="hover:text-white transition">Home</a></li>
              <li><a href="#about" className="hover:text-white transition">About Us</a></li>
              <li><a href="#coaches" className="hover:text-white transition">Our Coaches</a></li>
              <li><a href="#destinations" className="hover:text-white transition">Destinations</a></li>
              <li><a href="#blog" className="hover:text-white transition">Blog</a></li>
              <li><a href="#quote" className="hover:text-white transition">Request a Quote</a></li>
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h4 className="font-bold text-white text-xs uppercase tracking-widest mb-4">Our Services</h4>
            <ul className="flex flex-col gap-2.5 text-xs">
              <li><a href="#services" className="hover:text-white transition">Tour Operator Coach Hire</a></li>
              <li><a href="#services" className="hover:text-white transition">Corporate Coach Hire</a></li>
              <li><a href="#services" className="hover:text-white transition">Private Coach Hire</a></li>
            </ul>
          </div>

          {/* Service Coverage */}
          <div>
            <h4 className="font-bold text-white text-xs uppercase tracking-widest mb-4">Service Coverage</h4>
            <ul className="flex flex-col gap-2.5 text-xs">
              <li><a href="#destinations" className="hover:text-white transition">United Kingdom</a></li>
              <li><a href="#destinations" className="hover:text-white transition">Ireland</a></li>
              <li><a href="#destinations" className="hover:text-white transition">Europe</a></li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="font-bold text-white text-xs uppercase tracking-widest mb-4">Contact Information</h4>
            <ul className="flex flex-col gap-3 text-xs text-slate-300">
              <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-[#e50914]" /> [Company Phone Number]</li>
              <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-[#e50914]" /> [Company Email Address]</li>
              <li className="flex items-start gap-2"><MapPin className="w-4 h-4 text-[#e50914] shrink-0 mt-0.5" /> 32 Throstle Grove, Marple, Stockport, SK6 6DU</li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-12 border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs gap-4 text-slate-400">
          <p>© 2026 Travellers Globe. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Terms & Conditions</a>
            <a href="#" className="hover:text-white transition">Cookie Policy</a>
            <span className="text-slate-500">Site by: <strong className="text-slate-300">Akhirah Lab</strong></span>
          </div>
        </div>
      </footer>
    </>
  );
}
