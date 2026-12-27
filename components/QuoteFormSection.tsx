'use client';

import React, { useState } from 'react';
import { CheckCircle2, Phone, Mail } from 'lucide-react';

export default function QuoteFormSection() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    serviceType: 'Tour Operator Coach Hire',
    journeyType: 'Return Journey',
    passengers: '20 - 40 seats',
    pickup: '',
    destination: '',
    additionalStops: '',
    departureDate: '',
    departureTime: '',
    returnDate: '',
    returnTime: '',
    additionalInfo: '',
    agreeTerms: false,
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <section id="quote" className="py-24 bg-[#f8fafc] border-t border-slate-200">
      <div className="w-full px-4 md:px-8 lg:px-12 xl:px-16">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-200/80 p-8 md:p-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Heading & Info */}
            <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-28">
              <div className="text-xs uppercase tracking-widest font-semibold flex items-center gap-2">
                <span className="text-[#e50914]">09</span>
                <span className="text-slate-400">—</span>
                <span className="text-[#0b132b]">PLAN YOUR JOURNEY</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#0b132b] leading-tight">
                Request Your Coach Hire Quote
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Tell us about your upcoming journey and our team will get in touch to discuss your requirements and provide a tailored coach hire quotation.
              </p>
              
              <div className="pt-4 border-t border-slate-200 flex flex-col gap-4">
                <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Prefer to speak directly? Contact our team by phone or email to discuss your travel requirements.</p>
                <div className="flex items-center gap-3 text-sm text-[#0b132b] font-medium">
                  <Phone className="w-4 h-4 text-[#e50914]" /> +44 (0) 800 123 4567
                </div>
                <div className="flex items-center gap-3 text-sm text-[#0b132b] font-medium">
                  <Mail className="w-4 h-4 text-[#e50914]" /> info@travellersglobe.com
                </div>
              </div>

              {formSubmitted && (
                <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-2xl flex flex-col gap-3 mt-4">
                  <div className="flex items-center gap-2 text-emerald-900 font-serif font-bold text-lg">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" /> Thank you — your quote request has been sent.
                  </div>
                  <p className="text-emerald-700 text-xs leading-relaxed">
                    Our team will review your journey details and get in touch to discuss your requirements.
                  </p>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="mt-2 bg-[#0b132b] text-white px-4 py-2 rounded font-semibold text-[11px] uppercase tracking-wider self-start"
                  >
                    Submit Another Request
                  </button>
                </div>
              )}
            </div>

            {/* Right Column: Full Form */}
            <div className="lg:col-span-7 bg-[#f8fafc] p-6 sm:p-10 rounded-2xl border border-slate-200/80">
              <form onSubmit={handleFormSubmit} className="flex flex-col gap-8">
                {/* Personal Information */}
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-[#0b132b] mb-4 pb-2 border-b border-slate-200">
                    Personal Information
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Enter your full name"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full bg-white border border-slate-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#e50914]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Company Name (Optional)</label>
                      <input
                        type="text"
                        placeholder="Enter company name"
                        value={formData.companyName}
                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                        className="w-full bg-white border border-slate-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#e50914]"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="name@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-white border border-slate-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#e50914]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        placeholder="Enter phone number"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-white border border-slate-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#e50914]"
                      />
                    </div>
                  </div>
                </div>

                {/* Service Type */}
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-[#0b132b] mb-4 pb-2 border-b border-slate-200">
                    Service Type
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {['Tour Operator Coach Hire', 'Corporate Coach Hire', 'Private Coach Hire', 'Other'].map((type) => (
                      <label key={type} className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer bg-white p-3 rounded-lg border border-slate-200">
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

                {/* Journey Type */}
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-[#0b132b] mb-4 pb-2 border-b border-slate-200">
                    Journey Type
                  </h3>
                  <div className="grid grid-cols-3 gap-3">
                    {['One-Way Journey', 'Return Journey', 'Multi-Day Journey'].map((jType) => (
                      <label key={jType} className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer bg-white p-3 rounded-lg border border-slate-200">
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

                {/* Journey Information */}
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-[#0b132b] mb-4 pb-2 border-b border-slate-200">
                    Journey Information
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Number of Passengers *</label>
                      <select
                        value={formData.passengers}
                        onChange={(e) => setFormData({ ...formData, passengers: e.target.value })}
                        className="w-full bg-white border border-slate-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#e50914]"
                      >
                        <option>16 - 30 seats</option>
                        <option>20 - 40 seats</option>
                        <option>41 - 50 seats</option>
                        <option>51 - 61 seats</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Pick-up Location *</label>
                      <input
                        type="text"
                        required
                        placeholder="Town, city or postcode"
                        value={formData.pickup}
                        onChange={(e) => setFormData({ ...formData, pickup: e.target.value })}
                        className="w-full bg-white border border-slate-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#e50914]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Destination *</label>
                      <input
                        type="text"
                        required
                        placeholder="Where are you travelling to?"
                        value={formData.destination}
                        onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                        className="w-full bg-white border border-slate-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#e50914]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Additional Stops (Optional)</label>
                      <input
                        type="text"
                        placeholder="Add any stops on the route"
                        value={formData.additionalStops}
                        onChange={(e) => setFormData({ ...formData, additionalStops: e.target.value })}
                        className="w-full bg-white border border-slate-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#e50914]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Departure Date *</label>
                      <input
                        type="date"
                        required
                        value={formData.departureDate}
                        onChange={(e) => setFormData({ ...formData, departureDate: e.target.value })}
                        className="w-full bg-white border border-slate-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#e50914]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Departure Time</label>
                      <input
                        type="time"
                        value={formData.departureTime}
                        onChange={(e) => setFormData({ ...formData, departureTime: e.target.value })}
                        className="w-full bg-white border border-slate-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#e50914]"
                      />
                    </div>
                  </div>

                  {(formData.journeyType === 'Return Journey' || formData.journeyType === 'Multi-Day Journey') && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 p-4 bg-amber-50/50 border border-amber-200/60 rounded-xl">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">Return Date (If Applicable)</label>
                        <input
                          type="date"
                          value={formData.returnDate}
                          onChange={(e) => setFormData({ ...formData, returnDate: e.target.value })}
                          className="w-full bg-white border border-slate-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#e50914]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">Return Time (If Applicable)</label>
                        <input
                          type="time"
                          value={formData.returnTime}
                          onChange={(e) => setFormData({ ...formData, returnTime: e.target.value })}
                          className="w-full bg-white border border-slate-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#e50914]"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Additional Details */}
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-[#0b132b] mb-4 pb-2 border-b border-slate-200">
                    Additional Details
                  </h3>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Additional journey information</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us more about your itinerary, luggage requirements, accessibility needs or any other special arrangements."
                    value={formData.additionalInfo}
                    onChange={(e) => setFormData({ ...formData, additionalInfo: e.target.value })}
                    className="w-full bg-white border border-slate-300 rounded-lg p-4 text-sm focus:outline-none focus:border-[#e50914]"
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
                    className="w-full bg-[#e50914] hover:bg-[#c40711] text-white font-bold py-4 rounded-xl transition uppercase text-xs tracking-widest shadow-lg"
                  >
                    Submit Quote Request →
                  </button>
                  <p className="text-[11px] text-slate-400 text-center mt-3">*Required fields. This is an enquiry form only — not an instant booking or payment.</p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
