/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Trust from "./components/Trust";
import About from "./components/About";
import Treatments from "./components/Treatments";
import Transformations from "./components/Transformations";
import WhyChoose from "./components/WhyChoose";
import Testimonials from "./components/Testimonials";
import ClinicExperience from "./components/ClinicExperience";
import ContentCreator from "./components/ContentCreator";
import Faq from "./components/Faq";
import BookingForm from "./components/BookingForm";
import Footer from "./components/Footer";
import FloatingActions from "./floatingActions";

export default function App() {
  const [isPageBooting, setIsPageBooting] = useState(true);

  useEffect(() => {
    // Elegant loading delay simulating upscale custom portfolio setup
    const bootTimer = setTimeout(() => {
      setIsPageBooting(false);
    }, 1200);

    return () => clearTimeout(bootTimer);
  }, []);

  if (isPageBooting) {
    return (
      <div className="fixed inset-0 bg-[#050505] z-50 flex flex-col items-center justify-center space-y-6">
        {/* Glowing elite rings loader */}
        <div className="relative w-16 h-16">
          <span className="absolute inset-0 rounded-full border border-[#D4AF37]/20 animate-ping" />
          <span className="absolute inset-2 rounded-full border border-[#0EA5E9]/20 animate-pulse" />
          <div className="w-16 h-16 rounded-full border-t border-[#D4AF37] border-r border-[#0EA5E9] animate-spin" />
        </div>

        <div className="text-center space-y-2">
          <h2 className="font-serif text-lg tracking-[0.2em] uppercase font-bold text-white">
            DR. SHABEER ALI CHOLAKKAL
          </h2>
          <p className="font-mono text-[9px] tracking-[0.3em] text-[#D4AF37] uppercase font-bold">
            SMILE DESIGN ATELIER • KERALA
          </p>
        </div>
      </div>
    );
  }

  return (
    <div id="premium-brand-app" className="min-h-screen bg-[#050505] text-white selection:bg-[#D4AF37] selection:text-[#050505] overflow-x-hidden antialiased">
      {/* 1. Header Sticky Nav component */}
      <Navbar />

      {/* Main Sections flow */}
      <main>
        {/* 2. Fullscreen cinematic Hero */}
        <Hero />

        {/* 3. Authority six-pillar cards */}
        <Trust />

        {/* 4. Elegant Biography Storytelling */}
        <About />

        {/* 5. Custom searchable/filtered Treatments catalog */}
        <Treatments />

        {/* 6. Interactive Before & After comparative slider */}
        <Transformations />

        {/* 7. Why choose value pillars */}
        <WhyChoose />

        {/* 8. Luxury testimonial carousel + Patient Video Diaries popup */}
        <Testimonials />

        {/* 9. Clinic rooms & safety specs visual walk */}
        <ClinicExperience />

        {/* 10. Social educator presence & educational clip metrics */}
        <ContentCreator />

        {/* 11. FAQ intuitive micro accordion */}
        <Faq />

        {/* 12. Complete interactive Booking form */}
        <BookingForm />
      </main>

      {/* 13. Deep informative Footer */}
      <Footer />

      {/* 14. Sticky scrolling trackers, WhatsApp coordinator & SOS hotlines */}
      <FloatingActions />
    </div>
  );
}
