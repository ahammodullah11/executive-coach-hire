'use client';
import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  ChevronRight,
  ShieldCheck,
  Users,
  Compass,
  Award,
  Bus,
  Wifi,
  Zap,
  CheckCircle2,
  Star,
  Calendar,
  ChevronDown
} from 'lucide-react';

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Quote Form State
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    serviceType: 'Tour Operator Coach',
    journeyType: 'One-Way',
    passengers: '20 - 40 seats',
    pickup: '',
    destination: '',
    departureDate: '',
    departureTime: '',
    additionalInfo: '',
    agreeTerms: false,
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-900 font-sans">
      {/* Top Header Bar */}
      <div className="bg-[#0b132b] text-slate-300 text-xs py-2 px-4 md:px-12 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 hover:text-white transition">
              <MapPin className="w-3.5 h-3.5 text-[#e50914]" /> United Kingdom
            </span>
            <span className="flex items-center gap-1.5 hover:text-white transition">
              <MapPin className="w-3.5 h-3.5 text-[#e50914]" /> Ireland
            </span>
            <span className="flex items-center gap-1.5 hover:text-white transition">
              <MapPin className="w-3.5 h-3.5 text-[#e50914]" /> Europe
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a href="tel:08001234567" className="flex items-center gap-1.5 hover:text-white transition">
              <Phone className="w-3.5 h-3.5 text-[#e50914]" /> +44 (0) 800 123 4567
            </a>
            <a href="mailto:info@travellersglobe.com" className="flex items-center gap-1.5 hover:text-white transition">
              <Mail className="w-3.5 h-3.5 text-[#e50914]" /> info@travellersglobe.com
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header className="sticky top-0 z-50 bg-[#0b132b]/95 backdrop-blur border-b border-white/10 text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-12 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#e50914] flex items-center justify-center font-bold text-xl">
              TG
            </div>
            <div className="flex flex-col">
              <span className="font-bold tracking-wider text-lg uppercase">Travellers Globe</span>
              <span className="text-[10px] text-slate-400 tracking-widest uppercase">Executive Coach Hire</span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8 font-medium text-sm">
            <a href="#" className="text-[#e50914] hover:text-[#e50914] transition">Home</a>
            <a href="#about" className="hover:text-[#e50914] transition">About Us</a>
            <a href="#services" className="hover:text-[#e50914] transition">Services</a>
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

      {/* Hero Section */}
      <section className="relative bg-[#0b132b] text-white overflow-hidden py-24 lg:py-32">
        <div className="absolute inset-0 opacity-40 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=2000')" }}></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b132b] via-[#0b132b]/80 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 md:px-12 relative z-10 flex flex-col items-start gap-6 max-w-3xl">
          <span className="inline-block bg-[#e50914] text-white text-xs font-semibold px-3 py-1 uppercase tracking-widest rounded">
            Welcome to Travellers Globe
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight leading-tight">
            Executive Coach Hire
          </h1>
          <p className="text-lg sm:text-xl text-slate-200 max-w-2xl font-light leading-relaxed">
            Professional coach hire for tour operators, corporate clients and private groups across the UK, Ireland and Europe. Travel with comfort, punctuality and confidence, wherever your journey takes you.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="#quote"
              className="bg-[#e50914] hover:bg-[#c40711] text-white font-bold px-8 py-4 rounded shadow-lg transition uppercase text-sm tracking-wider flex items-center gap-2"
            >
              Request a Quote <ChevronRight className="w-4 h-4" />
            </a>
            <a
              href="#coaches"
              className="border-2 border-white hover:bg-white/15 text-white font-bold px-8 py-4 rounded transition uppercase text-sm tracking-wider"
            >
              Explore Our Coaches
            </a>
          </div>
        </div>
      </section>

      {/* Quick Service Highlights Bar */}
      <section className="bg-[#e50914] text-white py-6 border-b border-red-700">
        <div className="max-w-7xl mx-auto px-4 md:px-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/10 rounded-lg">
              <Bus className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-base">Executive Coach Travel</h3>
              <p className="text-xs text-white/80">Comfort-focused group transportation.</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/10 rounded-lg">
              <Compass className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-base">Extensive Travel Coverage</h3>
              <p className="text-xs text-white/80">Connecting the UK, Ireland and Europe.</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/10 rounded-lg">
              <Award className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-base">Tailored Travel Solutions</h3>
              <p className="text-xs text-white/80">Travel arrangements based on your requirements.</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/10 rounded-lg">
              <Users className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-base">Business & Private Travel</h3>
              <p className="text-xs text-white/80">Solutions for businesses and private groups.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Travellers Globe */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-12">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2 flex flex-col gap-6">
              <span className="text-[#e50914] font-bold text-xs uppercase tracking-widest">01 — About Travellers Globe</span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#0b132b] leading-tight">
                Your Travel Partner for Every Journey
              </h2>
              <p className="text-slate-600 leading-relaxed">
                At Travellers Globe, we provide executive coach hire solutions for businesses, tour operators and private groups travelling across the UK, Ireland and Europe.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Whether you are organising a multi-day tour, planning a corporate event or arranging transport for a private occasion, our approach is centred on your group's travel requirements.
              </p>
              <p className="text-slate-600 leading-relaxed">
                From the initial enquiry to journey planning, we aim to make group transportation straightforward, comfortable and convenient.
              </p>
              <div>
                <a href="#services" className="inline-flex items-center gap-2 text-[#0b132b] font-bold hover:text-[#e50914] transition">
                  More About Us <ChevronRight className="w-4 h-4 text-[#e50914]" />
                </a>
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <div className="rounded-lg overflow-hidden shadow-2xl border border-slate-200">
                <img
                  src="https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&q=80&w=1200"
                  alt="Travellers Globe Executive Coach"
                  className="w-full h-auto object-cover transform hover:scale-105 transition duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section id="services" className="py-20 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 md:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
            <span className="text-[#e50914] font-bold text-xs uppercase tracking-widest mb-2">02 — Our Services</span>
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

      {/* Our Coaches Section */}
      <section id="coaches" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-12">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="w-full lg:w-1/2 flex flex-col gap-6">
              <span className="text-[#e50914] font-bold text-xs uppercase tracking-widest">03 — Our Coaches</span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#0b132b] leading-tight">
                Travel in Comfort and Style
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Discover executive coach travel designed to make group journeys comfortable and enjoyable.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Whether you are planning a short-distance transfer or a multi-day European journey, let us help you find a coach hire solution suited to your group's requirements.
              </p>

              {/* Image Gallery */}
              <div className="grid grid-cols-2 gap-4 mt-2">
                <img
                  src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=600"
                  alt="Coach Interior"
                  className="rounded-lg shadow-md h-40 w-full object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&q=80&w=600"
                  alt="Coach Exterior"
                  className="rounded-lg shadow-md h-40 w-full object-cover"
                />
              </div>
              <span className="text-xs text-slate-500 italic">Additional facilities to be confirmed by Travellers Globe.</span>
            </div>

            {/* Coach Spec Card */}
            <div className="w-full lg:w-1/2 bg-[#0b132b] text-white rounded-xl shadow-2xl p-8 border border-white/10">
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

      {/* Why Choose Travellers Globe */}
      <section className="py-20 bg-[#0b132b] text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#e50914] font-bold text-xs uppercase tracking-widest mb-2 block">04 — Why Choose Travellers Globe</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
              More Than Transport. A Better Travel Experience.
            </h2>
            <p className="text-slate-300">
              We understand that every journey is different. Our approach is focused on providing coach hire solutions that suit your group, destination and travel plans.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white/5 border border-white/10 p-8 rounded-xl hover:bg-white/10 transition">
              <Users className="w-10 h-10 text-[#e50914] mb-4" />
              <h3 className="text-xl font-bold mb-2">Comfort-Focused Travel</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Executive coach travel with passenger comfort in focus.
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 p-8 rounded-xl hover:bg-white/10 transition">
              <Award className="w-10 h-10 text-[#e50914] mb-4" />
              <h3 className="text-xl font-bold mb-2">Professional Service</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                A professional approach to your group transportation requirements.
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 p-8 rounded-xl hover:bg-white/10 transition">
              <Compass className="w-10 h-10 text-[#e50914] mb-4" />
              <h3 className="text-xl font-bold mb-2">Extensive Travel Coverage</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Coach hire across the UK, Ireland and Europe.
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 p-8 rounded-xl hover:bg-white/10 transition">
              <Calendar className="w-10 h-10 text-[#e50914] mb-4" />
              <h3 className="text-xl font-bold mb-2">Flexible Journey Planning</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Travel solutions tailored to your itinerary and group needs.
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 p-8 rounded-xl hover:bg-white/10 transition">
              <ShieldCheck className="w-10 h-10 text-[#e50914] mb-4" />
              <h3 className="text-xl font-bold mb-2">Personalised Support</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Discuss your travel requirements directly with our team.
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 p-8 rounded-xl hover:bg-white/10 transition">
              <Users className="w-10 h-10 text-[#e50914] mb-4" />
              <h3 className="text-xl font-bold mb-2">Travel for Every Group</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Transportation solutions for businesses, tour operator and private customers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Where We Operate */}
      <section id="destinations" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#e50914] font-bold text-xs uppercase tracking-widest mb-2 block">05 — Where We Operate</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#0b132b] mb-4">
              Connecting the UK, Ireland & Europe
            </h2>
            <p className="text-slate-600">
              From local journeys to international group travels, Travellers Globe provides coach hire solutions across a wide range of destinations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#f8fafc] rounded-xl overflow-hidden border border-slate-200 shadow-md flex flex-col">
              <div className="h-64 relative">
                <img
                  src="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=800"
                  alt="United Kingdom"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="text-2xl font-serif font-bold text-[#0b132b] mb-2">United Kingdom</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    Explore coach hire for business travel, organised tours and private group days out across the UK.
                  </p>
                </div>
                <a href="#quote" className="inline-flex items-center gap-2 text-[#0b132b] font-bold text-sm hover:text-[#e50914] transition">
                  Explore UK Coach Hire <ChevronRight className="w-4 h-4 text-[#e50914]" />
                </a>
              </div>
            </div>

            <div className="bg-[#f8fafc] rounded-xl overflow-hidden border border-slate-200 shadow-md flex flex-col">
              <div className="h-64 relative">
                <img
                  src="https://images.unsplash.com/photo-1590089415647-7c0936e67e3d?auto=format&fit=crop&q=80&w=800"
                  alt="Ireland"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="text-2xl font-serif font-bold text-[#0b132b] mb-2">Ireland</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    Discover group transportation options for organised tours, business events and private travel across Ireland.
                  </p>
                </div>
                <a href="#quote" className="inline-flex items-center gap-2 text-[#0b132b] font-bold text-sm hover:text-[#e50914] transition">
                  Explore Ireland Coach Hire <ChevronRight className="w-4 h-4 text-[#e50914]" />
                </a>
              </div>
            </div>

            <div className="bg-[#f8fafc] rounded-xl overflow-hidden border border-slate-200 shadow-md flex flex-col">
              <div className="h-64 relative">
                <img
                  src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=800"
                  alt="Europe"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="text-2xl font-serif font-bold text-[#0b132b] mb-2">Europe</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    Plan international group journeys, multi-day tours and European coach travel across European destinations.
                  </p>
                </div>
                <a href="#quote" className="inline-flex items-center gap-2 text-[#0b132b] font-bold text-sm hover:text-[#e50914] transition">
                  Explore European Coach Hire <ChevronRight className="w-4 h-4 text-[#e50914]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Simple Booking Process */}
      <section className="py-20 bg-[#f8fafc] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 md:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#e50914] font-bold text-xs uppercase tracking-widest mb-2 block">06 — Simple Booking Process</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#0b132b] mb-4">
              Your Next Journey Starts Here
            </h2>
            <p className="text-slate-600">
              Arranging your coach hire is simple. Tell us about your journey, and let our team guide you through the next steps.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-xl shadow border border-slate-200 relative flex flex-col">
              <span className="text-4xl font-serif font-bold text-[#e50914] mb-4">01</span>
              <h3 className="font-bold text-lg text-[#0b132b] mb-2">Tell Us About Your Journey</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Share your travel dates, destinations, group size and journey requirements.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow border border-slate-200 relative flex flex-col">
              <span className="text-4xl font-serif font-bold text-[#e50914] mb-4">02</span>
              <h3 className="font-bold text-lg text-[#0b132b] mb-2">Receive Your Quote</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Our team reviews your requirements and provides a tailored coach hire quotation.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow border border-slate-200 relative flex flex-col">
              <span className="text-4xl font-serif font-bold text-[#e50914] mb-4">03</span>
              <h3 className="font-bold text-lg text-[#0b132b] mb-2">Confirm Your Booking</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Review your quotation and confirm your travel arrangements with our team.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow border border-slate-200 relative flex flex-col">
              <span className="text-4xl font-serif font-bold text-[#e50914] mb-4">04</span>
              <h3 className="font-bold text-lg text-[#0b132b] mb-2">Enjoy Your Journey</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Get ready for your planned group travel experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Business & Travel Partnerships */}
      <section className="py-20 bg-[#0b132b] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-12 flex flex-col lg:flex-row items-center gap-12">
          <div className="w-full lg:w-1/2">
            <img
              src="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=1000"
              alt="Partnerships"
              className="rounded-xl shadow-2xl border border-white/10 w-full h-auto"
            />
          </div>
          <div className="w-full lg:w-1/2 flex flex-col gap-6">
            <span className="text-[#e50914] font-bold text-xs uppercase tracking-widest">07 — Business & Travel Partnerships</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold leading-tight">
              Let's Build a Long-Term Travel Partnership
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Are you a tour operator, travel agency, destination management company or corporate organisation looking for a coach hire partner?
            </p>
            <p className="text-slate-300 leading-relaxed">
              Travellers Globe welcomes opportunities to build professional relationships with businesses that require group transportation across the UK, Ireland and Europe.
            </p>

            <div className="border-t border-white/10 pt-6 mt-2">
              <h4 className="font-semibold text-sm mb-4 text-[#e50914] uppercase tracking-wider">Who We Work With:</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-300">
                <div className="flex items-center gap-2"><ChevronRight className="w-4 h-4 text-[#e50914]" /> Tour Operators</div>
                <div className="flex items-center gap-2"><ChevronRight className="w-4 h-4 text-[#e50914]" /> Travel Agencies</div>
                <div className="flex items-center gap-2"><ChevronRight className="w-4 h-4 text-[#e50914]" /> Destination Management Companies</div>
                <div className="flex items-center gap-2"><ChevronRight className="w-4 h-4 text-[#e50914]" /> Corporate Organisations</div>
                <div className="flex items-center gap-2"><ChevronRight className="w-4 h-4 text-[#e50914]" /> Event Management Companies</div>
                <div className="flex items-center gap-2"><ChevronRight className="w-4 h-4 text-[#e50914]" /> Group Travel Organisers</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="#quote"
                className="bg-[#e50914] hover:bg-[#c40711] text-white font-semibold px-8 py-3.5 rounded transition uppercase text-xs tracking-wider shadow"
              >
                Become a Travel Partner
              </a>
              <a
                href="#contact"
                className="border border-white/35 hover:bg-white/15 text-white font-semibold px-8 py-3.5 rounded transition uppercase text-xs tracking-wider"
              >
                Contact Our Team
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Experiences */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#e50914] font-bold text-xs uppercase tracking-widest mb-2 block">08 — Customer Experiences</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#0b132b] mb-4">
              What Our Customers Say
            </h2>
            <p className="text-slate-600">
              Discover what our customers have to say about their travel experiences with Travellers Globe.
            </p>
          </div>

          <div className="bg-[#f8fafc] border border-slate-200 rounded-2xl p-8 lg:p-12 shadow-sm max-w-4xl mx-auto text-center">
            <div className="text-[#e50914] text-6xl font-serif mb-6">“</div>
            <blockquote className="text-xl md:text-2xl font-serif text-[#0b132b] mb-6 italic leading-relaxed">
              [Featured customer review — to be added once genuine reviews are collected]
            </blockquote>
            <div className="flex justify-center items-center gap-1 mb-4 text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>
            <span className="text-sm text-slate-500 font-medium uppercase tracking-wider block">[Customer Name] — [Service Type]</span>
            <span className="text-xs text-slate-400 mt-1 block">Source: Google Reviews</span>
          </div>
        </div>
      </section>

      {/* Request Your Coach Hire Quote Form */}
      <section id="quote" className="py-20 bg-[#f8fafc] border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8 md:p-12">
            <div className="mb-10">
              <span className="text-[#e50914] font-bold text-xs uppercase tracking-widest block mb-2">Plan Your Journey</span>
              <h2 className="text-3xl font-serif font-bold text-[#0b132b]">Request Your Coach Hire Quote</h2>
              <p className="text-slate-600 mt-2 text-sm">
                Tell us about your upcoming journey and our team will get in touch to discuss your requirements and provide a tailored coach hire quotation.
              </p>
            </div>

            {formSubmitted ? (
              <div className="bg-emerald-50 border border-emerald-200 p-8 rounded-xl text-center flex flex-col items-center gap-4">
                <CheckCircle2 className="w-12 h-12 text-emerald-600" />
                <h3 className="text-2xl font-serif font-bold text-emerald-900">Thank you — your quote request has been sent.</h3>
                <p className="text-emerald-700 max-w-md">
                  Our team will review your journey details and get in touch to discuss your requirements.
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="mt-4 bg-[#0b132b] text-white px-6 py-2.5 rounded font-semibold text-xs uppercase tracking-wider"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full border border-slate-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#e50914]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Company Name (Optional)</label>
                    <input
                      type="text"
                      placeholder="Company name"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className="w-full border border-slate-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#e50914]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full border border-slate-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#e50914]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="Enter phone number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full border border-slate-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#e50914]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Service Type</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {['Tour Operator Coach', 'Corporate Coach', 'Private Coach', 'Other'].map((type) => (
                      <label key={type} className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                        <input
                          type="radio"
                          name="serviceType"
                          checked={formData.serviceType === type}
                          onChange={() => setFormData({ ...formData, serviceType: type })}
                          className="text-[#e50914] focus:ring-[#e50914]"
                        />
                        {type}
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Journey Type</label>
                  <div className="flex flex-wrap gap-6">
                    {['One-Way', 'Return', 'Multi-Day'].map((jType) => (
                      <label key={jType} className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                        <input
                          type="radio"
                          name="journeyType"
                          checked={formData.journeyType === jType}
                          onChange={() => setFormData({ ...formData, journeyType: jType })}
                          className="text-[#e50914] focus:ring-[#e50914]"
                        />
                        {jType}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Number of Passengers *</label>
                    <select
                      value={formData.passengers}
                      onChange={(e) => setFormData({ ...formData, passengers: e.target.value })}
                      className="w-full border border-slate-300 rounded-lg px-4 py-3 text-sm bg-white focus:outline-none focus:border-[#e50914]"
                    >
                      <option>16 - 30 seats</option>
                      <option>20 - 40 seats</option>
                      <option>41 - 50 seats</option>
                      <option>51 - 61 seats</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Pick-up Location *</label>
                    <input
                      type="text"
                      required
                      placeholder="Town, city or postcode"
                      value={formData.pickup}
                      onChange={(e) => setFormData({ ...formData, pickup: e.target.value })}
                      className="w-full border border-slate-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#e50914]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Destination *</label>
                    <input
                      type="text"
                      required
                      placeholder="Where are you travelling to?"
                      value={formData.destination}
                      onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                      className="w-full border border-slate-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#e50914]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Additional Stops (Optional)</label>
                    <input
                      type="text"
                      placeholder="Add any stops on the route"
                      className="w-full border border-slate-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#e50914]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Departure Date *</label>
                    <input
                      type="date"
                      required
                      value={formData.departureDate}
                      onChange={(e) => setFormData({ ...formData, departureDate: e.target.value })}
                      className="w-full border border-slate-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#e50914]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Departure Time</label>
                    <input
                      type="time"
                      value={formData.departureTime}
                      onChange={(e) => setFormData({ ...formData, departureTime: e.target.value })}
                      className="w-full border border-slate-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#e50914]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Additional Journey Information</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your itinerary, luggage requirements, accessibility needs or any other special arrangements."
                    className="w-full border border-slate-300 rounded-lg p-4 text-sm focus:outline-none focus:border-[#e50914]"
                  ></textarea>
                </div>

                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    required
                    id="terms"
                    checked={formData.agreeTerms}
                    onChange={(e) => setFormData({ ...formData, agreeTerms: e.target.checked })}
                    className="mt-1 text-[#e50914] focus:ring-[#e50914]"
                  />
                  <label htmlFor="terms" className="text-xs text-slate-600">
                    I have read the Privacy Policy and understand that Travellers Globe will use my information to respond to my enquiry.
                  </label>
                </div>

                <div>
                  <button
                    type="submit"
                    className="w-full bg-[#e50914] hover:bg-[#c40711] text-white font-bold py-4 rounded-lg transition uppercase text-xs tracking-widest shadow-lg"
                  >
                    Submit Quote Request
                  </button>
                  <p className="text-[11px] text-slate-400 text-center mt-3">*Required fields. This is an enquiry form only — not an instant booking or payment.</p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 md:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#e50914] font-bold text-xs uppercase tracking-widest mb-2 block">FAQ</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#0b132b] mb-4">
              Everything You Need to Know
            </h2>
            <p className="text-slate-600">
              Find answers to common questions about our executive coach hire services and group travel arrangements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                q: "What area does Travellers Globe cover?",
                a: "We provide coach hire solutions across the UK, Ireland and Europe. Contact our team to discuss your specific route and destination."
              },
              {
                q: "Do you provide coach hire for corporate events?",
                a: "Yes, we provide professional group transportation for conferences, corporate trips, business events and company travel requirements."
              },
              {
                q: "What types of coach hire services do you offer?",
                a: "We offer Tour Operator coach hire, Corporate coach hire and Private coach hire tailored to group sizes from 16 to 61 seats."
              },
              {
                q: "Can travel agencies and tour operators work with us?",
                a: "Absolutely. We build long-term partnerships with tour operators, travel agencies, and destination management companies."
              },
              {
                q: "How can I request a coach hire quote?",
                a: "You can easily request a quote online using our quote request form above, or contact our team directly via phone or email."
              },
              {
                q: "How much does executive coach hire cost?",
                a: "Costs vary depending on journey distance, duration, passenger count, and specific itinerary requirements. Request a quote for a tailored price."
              },
              {
                q: "Can I arrange coach hire for a multi-day tour?",
                a: "Yes, we specialise in multi-day tours and international group journeys across the UK, Ireland and Europe."
              },
              {
                q: "How far in advance should I request a quote?",
                a: "We recommend requesting a quote as early as possible, especially for peak travel seasons and multi-day European tours."
              }
            ].map((faq, index) => (
              <div
                key={index}
                onClick={() => toggleFaq(index)}
                className="bg-[#f8fafc] border border-slate-200 rounded-xl p-6 cursor-pointer hover:border-slate-300 transition"
              >
                <div className="flex justify-between items-center gap-4">
                  <h3 className="font-serif font-bold text-lg text-[#0b132b]">{faq.q}</h3>
                  <ChevronDown className={`w-5 h-5 text-[#e50914] transform transition duration-300 ${activeFaq === index ? 'rotate-180' : ''}`} />
                </div>
                {activeFaq === index && (
                  <p className="text-slate-600 text-sm mt-4 pt-4 border-t border-slate-200 leading-relaxed">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Ready to Plan Your Next Journey CTA */}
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

      {/* Footer */}
      <footer id="contact" className="bg-[#070c1f] text-slate-400 text-sm border-t border-white/10 py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#e50914] flex items-center justify-center font-bold text-white text-base">
                TG
              </div>
              <span className="font-bold text-white text-lg tracking-wider uppercase">Travellers Globe</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Executive coach hire for tour operators, corporate clients and private groups across the UK, Ireland and Europe.
            </p>
            <span className="text-xs text-slate-500">Professional Service / Seamless Journeys</span>
          </div>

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

          <div>
            <h4 className="font-bold text-white text-xs uppercase tracking-widest mb-4">Our Services</h4>
            <ul className="flex flex-col gap-2.5 text-xs">
              <li><a href="#services" className="hover:text-white transition">Tour Operator Coach</a></li>
              <li><a href="#services" className="hover:text-white transition">Corporate Coach</a></li>
              <li><a href="#services" className="hover:text-white transition">Private Coach</a></li>
              <li><a href="#services" className="hover:text-white transition">Multi-Day Tours</a></li>
              <li><a href="#services" className="hover:text-white transition">European Travel</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white text-xs uppercase tracking-widest mb-4">Contact Information</h4>
            <ul className="flex flex-col gap-3 text-xs">
              <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-[#e50914]" /> +44 (0) 800 123 4567</li>
              <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-[#e50914]" /> info@travellersglobe.com</li>
              <li className="flex items-start gap-2"><MapPin className="w-4 h-4 text-[#e50914] shrink-0 mt-0.5" /> 30 Priory Grove, Aketon, Stockport, SK6 9DQ</li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-12 border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs gap-4">
          <p>© 2026 Travellers Globe. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Terms & Conditions</a>
            <a href="#" className="hover:text-white transition">Cookie Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
