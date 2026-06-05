/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Calendar, ArrowRight, ShieldCheck, Star, Users } from "lucide-react";
import { IMAGES, STATISTICS } from "../types";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-16 flex items-center bg-[#050505] overflow-hidden"
    >
      {/* Background gradients and light-leaks for boutique atmosphere */}
      <div className="absolute top-0 right-0 w-[500px] h-[550px] bg-[#0EA5E9]/[0.03] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[600px] h-[600px] bg-[#D4AF37]/[0.02] rounded-full blur-[160px] pointer-events-none" />
      
      {/* Subtle Grid Backdrop */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side Content Column */}
        <motion.div
          id="hero-content"
          className="lg:col-span-7 flex flex-col justify-center space-y-6 md:space-y-8"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center space-x-2 bg-white/[0.04] border border-white/[0.08] backdrop-blur-md px-4 py-1.5 rounded-full w-fit">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D4AF37]"></span>
            </span>
            <span className="font-sans text-[11px] tracking-[0.2em] uppercase font-bold text-[#D4AF37]">
              DR. SHABEER ALI CHOLAKKAL
            </span>
          </div>

          <div className="space-y-4">
            <h1 className="font-serif text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.1]">
              Crafting <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#D4AF37] to-[#0EA5E9] gold-glow">
                Confident Smiles
              </span>
            </h1>
            <p className="font-sans text-[#A1A1AA] text-base md:text-lg max-w-xl font-light leading-relaxed">
              Premium General & Cosmetic Dentistry Designed Around Comfort, Precision, and Beautiful Results. Experience world-class elite oral treatments right here in Kerala.
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            <a
              id="hero-book-cta"
              href="#book"
              className="flex items-center justify-center space-x-2 bg-gradient-to-r from-[#D4AF37] via-[#e2b83b] to-[#0EA5E9] hover:brightness-110 text-[#050505] font-sans font-bold text-sm tracking-wider uppercase py-4 px-8 rounded-full transition-all duration-300 transform hover:-translate-y-0.5 shadow-xl shadow-amber-500/10 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </a>
            <a
              id="hero-explore-cta"
              href="#treatments"
              className="flex items-center justify-center space-x-2 bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.1] text-[#FFFFFF] hover:border-[#D4AF37] font-sans font-semibold text-sm tracking-widest uppercase py-4 px-8 rounded-full transition-all duration-300"
            >
              <span>Explore Treatments</span>
              <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
            </a>
          </div>

          {/* Core Stat Widgets embedded briefly under description */}
          <div className="grid grid-cols-2 gap-4 md:gap-6 pt-6 border-t border-white/[0.05]">
            <div className="flex items-start space-x-3">
              <div className="p-2 rounded-lg bg-white/[0.02] border border-white/[0.05] text-[#D4AF37]">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-lg font-bold text-white">1000+ Outcomes</h4>
                <p className="font-sans text-xs text-[#A1A1AA]">Aesthetic smile makeovers completed</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="p-2 rounded-lg bg-white/[0.02] border border-white/[0.05] text-[#0EA5E9]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-lg font-bold text-white">Pain-Free Protocol</h4>
                <p className="font-sans text-xs text-[#A1A1AA]">State-of-the-art modern anesthesia</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Side Portrait & Glassmorphism Card */}
        <motion.div
          id="hero-portrait-col"
          className="lg:col-span-5 relative flex justify-center lg:justify-end"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          {/* Framed Doctor Photo Container */}
          <div className="relative w-full max-w-[340px] md:max-w-[400px] aspect-[3/4] rounded-3xl overflow-hidden border border-white/[0.08] bg-[#0B1220]/40 shadow-2xl p-2.5">
            {/* Fine design element: Thin luxury gold overlay frame */}
            <div className="absolute inset-1 border border-[#D4AF37]/20 rounded-2xl z-10 pointer-events-none" />
            <img
              src={IMAGES.drShabeerHero}
              alt="Dr. Shabeer Ali Cholakkal portrait"
              className="w-full h-full object-cover rounded-2xl object-center transition-all duration-500 scale-100 hover:scale-105"
              referrerPolicy="no-referrer"
            />
            {/* Ambient light glow behind */}
            <div className="absolute -inset-1 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80 z-1" />
          </div>

          {/* Floating Glassmorphism Appointment Card */}
          <motion.div
            id="floating-appointment-card"
            className="absolute -bottom-6 -left-4 sm:left-4 md:-left-8 luxury-glass p-5 rounded-2xl max-w-[280px] border border-white/[0.1] shadow-2xl z-20 hover:border-[#D4AF37]/50 transition-colors duration-500 group"
            initial={{ y: 20 }}
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
              <div className="flex items-center space-x-2">
                <span className="flex h-2.5 w-2.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="font-sans text-[10px] tracking-widest text-[#A1A1AA] uppercase font-bold">
                  CONSULTATION SLOT
                </span>
              </div>
              <div className="flex items-center text-[#D4AF37]">
                <Star className="w-3 h-3 fill-[#D4AF37]" />
                <span className="text-[11px] font-sans font-bold ml-1">5.0 Star</span>
              </div>
            </div>

            <div className="pt-3 space-y-2">
              <span className="font-serif text-sm font-semibold text-white block">
                Next Available Today
              </span>
              <p className="font-sans text-[12px] text-[#A1A1AA] leading-relaxed">
                Schedule a Digital Smile design session with Dr. Shabeer Ali today.
              </p>
              <a
                href="#book"
                className="w-full mt-2 h-9 flex items-center justify-center bg-white/[0.05] hover:bg-[#D4AF37] hover:text-[#050505] text-[#D4AF37] font-sans text-xs font-bold uppercase tracking-wider rounded-lg transition-all duration-300"
              >
                Claim This Slot
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Row of Detailed Beautiful Stats below the fold */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/[0.05] to-transparent" />
    </section>
  );
}
