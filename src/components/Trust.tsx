/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Sparkles, HeartHandshake, ShieldCheck, Microscope, UserCheck, Star } from "lucide-react";
import { TRUST_CARDS } from "../types";

// Helper to assign icons to trust cards dynamically
const getIcon = (title: string) => {
  switch (title) {
    case "General Dentistry":
      return <Microscope className="w-6 h-6 text-[#0EA5E9]" />;
    case "Cosmetic Dentistry":
      return <Sparkles className="w-6 h-6 text-[#D4AF37]" />;
    case "Smile Makeovers":
      return <Star className="w-6 h-6 text-[#D4AF37]" />;
    case "Modern Techniques":
      return <ShieldCheck className="w-6 h-6 text-[#0EA5E9]" />;
    case "Patient Satisfaction":
      return <HeartHandshake className="w-6 h-6 text-[#D4AF37]" />;
    default:
      return <UserCheck className="w-6 h-6 text-[#FFFFFF]" />;
  }
};

const cardContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const cardItemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function Trust() {
  return (
    <section id="trust" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Background aesthetic touches */}
      <div className="absolute top-[40%] right-[-10%] w-[450px] h-[450px] bg-[#D4AF37]/[0.015] rounded-full blur-[140px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Elite Heading Group */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="font-mono text-[11px] tracking-[0.25em] text-[#D4AF37] uppercase font-bold">
            TRUST & CLINICAL AUTHORITY
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-white">
            Uncompromising Excellence in Modern Clinical Dentistry
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-4" />
          <p className="font-sans text-[#A1A1AA] text-sm md:text-base font-light">
            Crafting beautiful smiles requires a flawless synthesis of elite dental science, modern medical precision, and exquisite structural artistry.
          </p>
        </div>

        {/* Staggered Grid of Trust Cards */}
        <motion.div
          id="trust-cards-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          variants={cardContainerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {TRUST_CARDS.map((card, idx) => (
            <motion.div
              key={card.title}
              id={`trust-card-${idx}`}
              className="luxury-glass p-8 rounded-2xl relative border border-white/[0.04] transition-all duration-500 overflow-hidden group hover:bg-[#0B1220]/60 hover:-translate-y-1 hover:border-[#D4AF37]/45 flex flex-col justify-between"
              variants={cardItemVariants}
            >
              {/* Subtle background gradient overlay on card hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.01] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              {/* Gold light corner accent */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-[#D4AF37]/5 to-transparent rounded-tr-2xl pointer-events-none" />

              <div>
                {/* Header Row */}
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 bg-white/[0.02] border border-white/[0.05] rounded-xl group-hover:bg-[#D4AF37]/10 group-hover:border-[#D4AF37]/20 transition-all duration-500">
                    {getIcon(card.title)}
                  </div>
                  <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-white/30 font-bold px-2.5 py-1 bg-white/[0.02] border border-white/[0.04] rounded-full group-hover:text-[#D4AF37] group-hover:border-[#D4AF37]/10 group-hover:bg-[#D4AF37]/5 transition-all duration-500">
                    {card.tag}
                  </span>
                </div>

                {/* Content */}
                <span className="font-mono text-[11px] tracking-wider uppercase text-[#D4AF37]/60 block mb-1">
                  {card.subtitle}
                </span>
                <h3 className="font-serif text-xl font-bold text-white mb-3 group-hover:text-white transition-colors duration-300">
                  {card.title}
                </h3>
                <p className="font-sans text-[#A1A1AA] text-sm font-light leading-relaxed group-hover:text-white/80 transition-colors duration-300">
                  {card.description}
                </p>
              </div>

              {/* Lower dynamic visual detail - simple golden link highlight line */}
              <div className="w-full h-[1px] bg-white/[0.03] mt-6 group-hover:bg-gradient-to-r group-hover:from-[#D4AF37]/50 group-hover:to-[#0EA5E9]/50 transition-all duration-500" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
