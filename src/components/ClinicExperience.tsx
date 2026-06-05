/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Trees, ShieldAlert, Cpu, CheckCircle } from "lucide-react";
import { IMAGES } from "../types";

export default function ClinicExperience() {
  const customSpecs = [
    {
      icon: <Trees className="w-5 h-5 text-[#D4AF37]" />,
      title: "Atmosphere & Relaxation",
      desc: "Architectural sound dampening walls paired with warm indirect LED illumination, five-star boutique leather chairs, and a calming outdoor view."
    },
    {
      icon: <ShieldAlert className="w-5 h-5 text-[#0EA5E9]" />,
      title: "Absolute Clinical Purity",
      desc: "Equipped with state-of-the-art Class-100 multi-stage HEPA cleanroom filtration and chemical-microbial sterilization units exceeding international standards."
    },
    {
      icon: <Cpu className="w-5 h-5 text-[#D4AF37]" />,
      title: "High-Definition Aesthetics",
      desc: "Our treatment bays feature ultra-clean ceiling entertainment systems and active noise-canceling headsets so you can relax during procedures."
    }
  ];

  return (
    <section id="experience" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-[20%] right-[-15%] w-[600px] h-[600px] bg-[#D4AF37]/[0.015] rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Narrative Copy & Bullet Metrics (Col Span 6) */}
          <motion.div
            id="experience-narrative"
            className="lg:col-span-6 space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="space-y-4">
              <span className="font-mono text-xs tracking-[0.25em] text-[#D4AF37] uppercase font-bold block">
                ATELIER ENVIRONMENT
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight">
                An Experience That Redefines Healthcare Architecture
              </h2>
              <div className="w-16 h-[2.5px] bg-[#D4AF37]" />
              <p className="font-sans text-[#A1A1AA] text-sm md:text-base font-light leading-relaxed">
                We believe that healing begins the direct second you arrive. Our consultation salons and treatment rooms in Mavoor Road, Calicut & KM Junction, Malappuram represent a deliberate departure from clinical sterile environments. They are tranquil sanctuaries crafted with natural textures and modern medical safety protocols.
              </p>
            </div>

            {/* List of Details with Icons */}
            <div className="space-y-6">
              {customSpecs.map((spec) => (
                <div key={spec.title} className="flex space-x-4 items-start group">
                  <div className="mt-1 p-2.5 bg-[#0B1220] border border-white/[0.08] rounded-xl group-hover:border-[#D4AF37]/50 group-hover:bg-[#0B1220]/80 transition-all duration-300">
                    {spec.icon}
                  </div>
                  <div>
                    <h4 className="font-serif text-base font-bold text-white group-hover:text-[#D4AF37] transition-all duration-300">
                      {spec.title}
                    </h4>
                    <p className="font-sans text-[#A1A1AA] text-xs md:text-sm font-light leading-relaxed">
                      {spec.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Micro badge indicators */}
            <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-white/[0.04]">
              <div className="flex items-center space-x-1 text-xs text-white/70">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span className="font-sans font-light">ISO Sterilization Accents</span>
              </div>
              <div className="flex items-center space-x-1 text-xs text-white/70">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span className="font-sans font-light">Laser-Diodes Equipped</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: High Quality Generated Photo Frame (Col Span 6) */}
          <motion.div
            id="experience-photo-column"
            className="lg:col-span-6 relative flex justify-center"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="relative w-full aspect-[16/10] rounded-3xl overflow-hidden border border-white/[0.08] bg-[#0B1220]/30 p-2 shadow-2xl">
              {/* Premium overlay lines */}
              <div className="absolute inset-1.5 border border-[#D4AF37]/20 rounded-2xl z-10 pointer-events-none" />
              <img
                src={IMAGES.luxuryClinicRoom}
                alt="Dr. Shabeer Ali's Luxury Clinic Treatment Room"
                className="w-full h-full object-cover rounded-2xl object-center transition-transform duration-700 hover:scale-[1.03]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-1 pointer-events-none" />

              {/* Floating tech highlight label */}
              <div className="absolute top-6 left-6 luxury-glass py-1.5 px-3 rounded-lg border border-white/15 text-[10px] uppercase font-mono tracking-wider font-bold">
                • MAF-100 CERTIFIED PREMISES
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
