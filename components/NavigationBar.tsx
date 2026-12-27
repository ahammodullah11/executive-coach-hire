'use client';

import React, { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';

export default function NavigationBar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 right-0 z-50 bg-transparent text-white">
      <div className="w-full px-4 md:px-8 lg:px-12 xl:px-16 h-24 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <div className="flex items-center">
            <span className="text-[#e50914] font-bold text-3xl font-serif tracking-tighter">🛞</span>
            <span className="font-serif font-bold text-xl md:text-2xl tracking-wider uppercase ml-1">
              TRAVELLERS GLOBE
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-8 font-normal text-sm tracking-wide">
          <a href="#" className="text-white hover:text-[#e50914] transition">Home</a>
          <a href="#about" className="hover:text-[#e50914] transition">About Us</a>
          <a href="#services" className="hover:text-[#e50914] transition flex items-center gap-1">
            Services <ChevronDown className="w-3.5 h-3.5 text-slate-300" />
          </a>
          <a href="#coaches" className="hover:text-[#e50914] transition">Our Coaches</a>
          <a href="#destinations" className="hover:text-[#e50914] transition">Destinations</a>
          <a href="#blog" className="hover:text-[#e50914] transition">Blog</a>
          <a href="#contact" className="hover:text-[#e50914] transition">Contact Us</a>
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href="#quote"
            className="bg-[#e50914] hover:bg-[#c40711] text-white font-semibold px-6 py-2.5 rounded shadow-md transition duration-200 uppercase text-xs tracking-wider"
          >
            Request a Quote
          </a>
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-white p-2 focus:outline-none"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0b132b] border-b border-white/10 px-4 py-6 flex flex-col gap-4">
          <a href="#" onClick={() => setMobileMenuOpen(false)} className="text-[#e50914] font-medium py-2">Home</a>
          <a href="#about" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#e50914] font-medium py-2">About Us</a>
          <a href="#services" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#e50914] font-medium py-2">Services</a>
          <a href="#coaches" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#e50914] font-medium py-2">Our Coaches</a>
          <a href="#destinations" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#e50914] font-medium py-2">Destinations</a>
          <a href="#blog" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#e50914] font-medium py-2">Blog</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#e50914] font-medium py-2">Contact Us</a>
          <a
            href="#quote"
            onClick={() => setMobileMenuOpen(false)}
            className="bg-[#e50914] text-center text-white font-semibold py-3 rounded uppercase text-xs tracking-wider mt-2"
          >
            Request a Quote
          </a>
        </div>
      )}
    </header>
  );
}
