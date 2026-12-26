import React from 'react';
import HeaderBar from '@/components/HeaderBar';
import NavigationBar from '@/components/NavigationBar';
import HeroSection from '@/components/HeroSection';
import HighlightsBar from '@/components/HighlightsBar';
import AboutSection from '@/components/AboutSection';
import ServicesSection from '@/components/ServicesSection';
import CoachesSection from '@/components/CoachesSection';
import WhyChooseUsSection from '@/components/WhyChooseUsSection';
import DestinationsSection from '@/components/DestinationsSection';
import BookingProcessSection from '@/components/BookingProcessSection';
import PartnershipsSection from '@/components/PartnershipsSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import QuoteFormSection from '@/components/QuoteFormSection';
import FaqSection from '@/components/FaqSection';
import CtaBanner from '@/components/CtaBanner';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-900 font-sans">
      <NavigationBar />
      <HeroSection />
      <HighlightsBar />
      <AboutSection />
      <ServicesSection />
      <CoachesSection />
      <WhyChooseUsSection />
      <DestinationsSection />
      <BookingProcessSection />
      <PartnershipsSection />
      <TestimonialsSection />
      <QuoteFormSection />
      <FaqSection />
      <CtaBanner />
      <Footer />
    </div>
  );
}
