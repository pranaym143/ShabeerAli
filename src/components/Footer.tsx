/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Instagram, Youtube, Phone, Mail, MapPin, Heart, ChevronRight } from "lucide-react";
import { CLINIC_LOCATIONS } from "../types";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const exploreLinks = [
    { name: "About Dr. Shabeer", href: "#about" },
    { name: "Signature Treatments", href: "#treatments" },
    { name: "Before & After Results", href: "#gallery" },
    { name: "Why Patients Choose Us", href: "#why-choose" },
    { name: "High-End Experience", href: "#experience" }
  ];

  const helperLinks = [
    { name: "Frequently Asked Questions", href: "#faq" },
    { name: "Secure Booking Slot", href: "#book" }
  ];

  return (
    <footer id="footer" className="bg-[#050505] border-t border-white/[0.05] pt-20 pb-10 relative overflow-hidden">
      {/* Background flare */}
      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-[#D4AF37]/[0.01] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
        
        {/* Col 1: Brand & Professional summary (Col Span 4) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="flex flex-col">
            <span className="font-serif text-xl tracking-widest text-[#FFFFFF] font-bold">
              DR. SHABEER ALI
            </span>
            <span className="font-sans text-[10px] tracking-[0.3em] text-[#D4AF37] uppercase font-bold">
              Cosmetic Dentist & Atelier
            </span>
          </div>
          
          <p className="font-sans text-[#A1A1AA] text-xs md:text-sm font-light leading-relaxed">
            Curating state-of-the-art general and cosmetic dental transformations across Kerala. Merging digital smile design, advanced laser therapies, and a comfort-first atmosphere.
          </p>

          <div className="flex space-x-3.5 pt-2">
            <a
              href="https://instagram.com/dr_shabeer"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-white/[0.02] border border-white/[0.06] text-[#A1A1AA] hover:text-[#D4AF37] hover:border-[#D4AF37]/35 transition-all"
              title="Dr. Shabeer Ali on Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-white/[0.02] border border-white/[0.06] text-[#A1A1AA] hover:text-red-500 hover:border-red-500/35 transition-all"
              title="Dr. Shabeer Ali's YouTube Academy"
            >
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Col 2: High-End Treatments Quick link (Col Span 3) */}
        <div className="lg:col-span-3 space-y-6">
          <h4 className="font-serif text-[#FFFFFF] text-sm font-bold uppercase tracking-wider">
            Explore Atelier
          </h4>
          <ul className="space-y-3">
            {exploreLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="font-sans text-xs text-[#A1A1AA] hover:text-white transition-all flex items-center group"
                >
                  <ChevronRight className="w-3.5 h-3.5 mr-1 text-[#D4AF37] opacity-0 group-hover:opacity-100 transition-all transform -translate-x-1 group-hover:translate-x-0" />
                  <span>{link.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Assistance Support info links (Col Span 2) */}
        <div className="lg:col-span-2 space-y-6">
          <h4 className="font-serif text-[#FFFFFF] text-sm font-bold uppercase tracking-wider">
            Clarity & Help
          </h4>
          <ul className="space-y-3">
            {helperLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="font-sans text-xs text-[#A1A1AA] hover:text-white transition-all flex items-center group"
                >
                  <ChevronRight className="w-3.5 h-3.5 mr-1 text-[#0EA5E9] opacity-0 group-hover:opacity-100 transition-all transform -translate-x-1 group-hover:translate-x-0" />
                  <span>{link.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 4: Rapid Contact locations metrics (Col Span 3) */}
        <div className="lg:col-span-3 space-y-6">
          <h4 className="font-serif text-[#FFFFFF] text-sm font-bold uppercase tracking-wider">
            Atelier Directory
          </h4>
          
          <div className="space-y-4">
            <div className="flex space-x-3 items-start">
              <MapPin className="w-4.5 h-4.5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-sans text-xs text-white font-bold block">Calicut Clinic</span>
                <p className="font-sans text-[11px] text-[#A1A1AA] leading-relaxed">
                  Mavoor Road, Calicut, Kerala
                </p>
              </div>
            </div>

            <div className="flex space-x-3 items-start">
              <MapPin className="w-4.5 h-4.5 text-[#0EA5E9] flex-shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-sans text-xs text-white font-bold block">Malappuram Clinic</span>
                <p className="font-sans text-[11px] text-[#A1A1AA] leading-relaxed">
                  KM Junction, Malappuram, Kerala
                </p>
              </div>
            </div>
            
            <div className="flex space-x-3 items-start pt-2 border-t border-white/[0.04]">
              <Phone className="w-4.5 h-4.5 text-[#D4AF37] flex-shrink-0" />
              <a href="tel:+917012368517" className="font-sans text-xs text-white font-semibold hover:underline">
                +91 70123 68517
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* Under-footer copy with ethical medical disclaimers */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 border-t border-white/[0.04] flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="space-y-1 text-center md:text-left">
          <p className="font-sans text-[11px] text-white/40">
            &copy; {currentYear} Dr. Shabeer Ali Cholakkal Dental Atelier. All Rights Reserved.
          </p>
          <p className="font-sans text-[9px] text-white/30 max-w-xl leading-relaxed">
            Dental Disclaimer: Dental veneers, laser therapies, and cosmetic details displayed are simulation outcomes representing standard aesthetics. Consult Dr. Shabeer for personalized anatomical diagnostics.
          </p>
        </div>

        <div className="flex items-center space-x-2 text-[10px] font-sans text-white/40">
          <span>Crafted with</span>
          <Heart className="w-3 h-3 text-[#D4AF37] fill-[#D4AF37]" />
          <span>in Kerala</span>
        </div>

      </div>
    </footer>
  );
}
