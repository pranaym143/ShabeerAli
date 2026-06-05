/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { UserCheck, Cpu, Heart, Trees, Award, ShieldAlert, Sparkles, CircleCheck } from "lucide-react";

interface BenefitItem {
  icon: React.ReactNode;
  label: string;
  title: string;
  description: string;
}

export default function WhyChoose() {
  const benefits: BenefitItem[] = [
    {
      icon: <UserCheck className="w-5 h-5 text-[#D4AF37]" />,
      label: "INDIVIDUAL ARCHITECTURE",
      title: "Personalized Digital Care",
      description: "No cookie-cutter teeth structures. Each veneer, implant, and aligner is computationally calibrated around your native facial kinetics."
    },
    {
      icon: <Cpu className="w-5 h-5 text-[#0EA5E9]" />,
      label: "NEXT-GEN SYSTEMS",
      title: "Modern Intraoral Technology",
      description: "Utilizing 3D color scanning and automated dental milling. Say goodbye to uncomfortable goopy paste trays of traditional clinics."
    },
    {
      icon: <Heart className="w-5 h-5 text-[#D4AF37]" />,
      label: "PAINLESS PHILOSOPHY",
      title: "Comfort-Focused Treatment",
      description: "Laser therapies and advanced computer-controlled dynamic sedation protocols ensure a high-end, completely stress-free visit."
    },
    {
      icon: <Sparkles className="w-5 h-5 text-[#0EA5E9]" />,
      label: "ORGANIC TRANSLUCENCY",
      title: "Natural-Looking Results",
      description: "By custom layering ceramics, we mimic the genuine enamel's micro-ridges and glass highlights, avoiding look-alike white veneers."
    },
    {
      icon: <Award className="w-5 h-5 text-[#D4AF37]" />,
      label: "MASTER CLINICIAN",
      title: "Trusted Cosmetic Expertise",
      description: "Dr. Shabeer Ali's extensive training in aesthetic medicine and laser dentistry guarantees standard-defining technical mastery."
    },
    {
      icon: <CircleCheck className="w-5 h-5 text-[#0EA5E9]" />,
      label: "ELITE HEALTHCARE ACCENTS",
      title: "Professional Clinical Excellence",
      description: "Unremitting commitment to absolute sterilization routines, premium materials from Europe, and high patient medical confidentiality."
    }
  ];

  return (
    <section id="why-choose" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Background element */}
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#D4AF37]/[0.01] rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Title block */}
        <div className="max-w-3xl mb-20 space-y-4">
          <span className="font-mono text-xs tracking-[0.25em] text-[#D4AF37] uppercase font-bold block">
            THE ATELIER ADVANTAGE
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-white">
            Why Discerning Patients Choose <br />Dr. Shabeer Ali Cholakkal
          </h2>
          <div className="w-20 h-[1.5px] bg-[#D4AF37] mt-4" />
          <p className="font-sans text-[#A1A1AA] text-sm md:text-base font-light max-w-xl">
            Redefining dental experiences entirely. We merge highly sterile, premium healthcare precision with a boutique five-star patient care environment.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              id={`benefit-${index}`}
              className="p-8 rounded-2xl bg-[#0B1220]/20 border border-white/[0.03] hover:border-[#D4AF37]/30 transition-all duration-500 hover:bg-[#0B1220]/45 flex flex-col justify-between"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="space-y-6">
                {/* Icon wrapper with circular glow */}
                <div className="p-3 w-fit bg-white/[0.02] border border-white/[0.06] rounded-xl hover:scale-105 transition-transform duration-300">
                  {benefit.icon}
                </div>

                <div className="space-y-2">
                  <span className="font-mono text-[9px] tracking-[0.2em] font-bold text-[#D4AF37] block">
                    {benefit.label}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-white">
                    {benefit.title}
                  </h3>
                  <p className="font-sans text-[#A1A1AA] text-xs md:text-sm font-light leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>

              {/* Decorative card index indicator */}
              <div className="flex justify-end pt-6">
                <span className="font-mono text-[10px] text-white/5 font-bold">
                  0{index + 1} // PRESTIGE
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Large aesthetic visual highlight statement */}
        <div className="mt-16 p-8 md:p-12 rounded-3xl bg-gradient-to-r from-[#0B1220]/40 to-transparent border border-white/[0.04] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h4 className="font-serif text-lg md:text-xl font-bold text-white">
              Ready to see your digital smile mockup?
            </h4>
            <p className="font-sans text-xs md:text-sm text-[#A1A1AA] font-light">
              Schedule a premium smile architecture appointment where we photograph and design your ideal teeth contours.
            </p>
          </div>
          <a
            href="#book"
            className="flex-shrink-0 bg-[#D4AF37] hover:bg-[#0EA5E9] text-[#050505] font-sans font-bold text-xs uppercase tracking-widest py-3.5 px-8 rounded-full transition-all duration-300 transform hover:-translate-y-0.5"
          >
            Schedule Mockup
          </a>
        </div>

      </div>
    </section>
  );
}
