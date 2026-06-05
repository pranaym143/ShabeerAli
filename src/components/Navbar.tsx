/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Menu, X, Calendar, MessageSquare, Instagram, Youtube } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Treatments", href: "#treatments" },
    { name: "Smile Gallery", href: "#gallery" },
    { name: "Why Us", href: "#why-choose" },
    { name: "Clinic Experience", href: "#experience" },
    { name: "Creator Life", href: "#creator" },
    { name: "FAQ", href: "#faq" }
  ];

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-[#050505]/80 backdrop-blur-md border-b border-white/[0.05] py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand / Logo */}
        <a id="nav-logo" href="#" className="group flex flex-col">
          <span className="font-serif text-lg md:text-xl tracking-widest text-[#FFFFFF] font-bold group-hover:text-[#D4AF37] transition-colors duration-300">
            DR. SHABEER ALI
          </span>
          <span className="font-sans text-[9px] tracking-[0.3em] text-[#D4AF37] uppercase font-semibold">
            Cosmetic Dentist & Atelier
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav id="desktop-nav" className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-sans text-[13px] tracking-wider text-[#A1A1AA] hover:text-[#FFFFFF] transition-all duration-300 relative group uppercase"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#D4AF37] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Desktop Action Button */}
        <div className="hidden lg:flex items-center space-x-4">
          <a
            href="https://instagram.com/dr_shabeer"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#A1A1AA] hover:text-[#D4AF37] transition-colors duration-300"
            title="Follow Dr. Shabeer on Instagram"
          >
            <Instagram className="w-5 h-5" />
          </a>
          <a
            href="tel:+917012368517"
            className="font-sans text-[13px] text-[#A1A1AA] hover:text-[#D4AF37] transition-colors font-medium border-r border-white/10 pr-4"
          >
            +91 70123 68517
          </a>
          <a
            id="nav-cta-booking"
            href="#book"
            className="flex items-center space-x-2 bg-gradient-to-r from-[#D4AF37]/90 to-[#D4AF37] hover:from-[#D4AF37] hover:to-[#0EA5E9] text-[#050505] font-sans font-semibold text-[13px] uppercase tracking-wider py-2.5 px-6 rounded-full transition-all duration-500 shadow-md hover:shadow-cyan-500/10 cursor-pointer transform hover:-translate-y-0.5"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Appointment</span>
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex items-center lg:hidden space-x-4">
          <a
            href="tel:+917012368517"
            className="text-[#D4AF37] hover:text-white transition-colors"
          >
            <MessageSquare className="w-5 h-5" />
          </a>
          <button
            id="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-[#FFFFFF] focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <div
          id="mobile-drawer"
          className="lg:hidden absolute top-full left-0 w-full bg-[#050505] border-b border-white/[0.05] shadow-2xl py-6 px-6 slide-in"
        >
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-sans text-[15px] tracking-wider text-[#A1A1AA] hover:text-[#FFFFFF] py-2 transition-colors duration-300 border-b border-white/[0.02]"
              >
                {link.name}
              </a>
            ))}
            <div className="flex flex-col pt-4 space-y-4">
              <div className="flex items-center justify-between text-sm text-[#A1A1AA]">
                <span>Immediate Booking:</span>
                <a href="tel:+917012368517" className="text-[#D4AF37] font-semibold">
                  +91 70123 68517
                </a>
              </div>
              <div className="flex space-x-4">
                <a
                  href="https://instagram.com/dr_shabeer"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center space-x-2 bg-white/[0.03] hover:bg-white/[0.08] text-white py-2.5 rounded-lg text-sm border border-white/5 transition-all"
                >
                  <Instagram className="w-4 h-4 text-[#D4AF37]" />
                  <span>Instagram @dr_shabeer</span>
                </a>
              </div>
              <a
                id="mobile-drawer-cta"
                href="#book"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full flex items-center justify-center space-x-2 bg-[#D4AF37] hover:bg-[#0EA5E9] text-[#050505] font-sans font-semibold text-center py-3 rounded-lg tracking-wider text-sm transition-all duration-300"
              >
                <Calendar className="w-4 h-4" />
                <span>BOOK APPOINTMENT</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
