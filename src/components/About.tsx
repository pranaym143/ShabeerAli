/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Sparkles, Award, Star, Compass } from "lucide-react";
import { IMAGES } from "../types";

export default function About() {
  const highlights = [
    {
      icon: <Sparkles className="w-5 h-5 text-[#D4AF37]" />,
      title: "Cosmetic Artistry",
      desc: "Specialized in porcelain dental veneers & facial smile harmonization."
    },
    {
      icon: <Award className="w-5 h-5 text-[#0EA5E9]" />,
      title: "Painless Laser Tech",
      desc: "Minimally invasive therapies designed around ultimate physical comfort."
    },
    {
      icon: <Compass className="w-5 h-5 text-[#D4AF37]" />,
      title: "Digital Designing",
      desc: "Every dynamic veneer contour custom-matched via facial photography."
    }
  ];

  return (
    <section id="about" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Background element */}
      <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-[#0EA5E9]/[0.02] rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Portrait & Decorative borders */}
          <motion.div
            id="about-portrait-wrapper"
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Elegant luxury framing */}
            <div className="relative aspect-[3/4] w-full max-w-[400px] mx-auto rounded-3xl overflow-hidden border border-white/[0.08] bg-[#0B1220]/30 p-2">
              <div className="absolute inset-1.5 border border-[#D4AF37]/30 rounded-2xl z-10 pointer-events-none" />
              
              <img
                src={IMAGES.drShabeerAbout}
                alt="Dr. Shabeer Ali Cholakkal in the clinic setting"
                className="w-full h-full object-cover rounded-2xl object-center transition-transform duration-700 hover:scale-[1.03]"
                referrerPolicy="no-referrer"
              />
              
              {/* Aesthetic golden tag */}
              <div className="absolute bottom-6 right-6 luxury-glass py-2 px-4 rounded-xl border border-[#D4AF37]/30 z-20 flex items-center space-x-1.5 shadow-xl">
                <Star className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
                <span className="font-sans text-[11px] font-bold text-white uppercase tracking-wider">
                  Kerala's Smile Atelier
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Narrative Storytelling */}
          <motion.div
            id="about-content"
            className="lg:col-span-7 space-y-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="space-y-4">
              <span className="font-mono text-xs tracking-[0.25em] text-[#D4AF37] uppercase font-bold block">
                MEET THE ARTIST
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight">
                Architect of Bespoke, Beautiful Smiles
              </h2>
              <div className="w-[100px] h-[1px] bg-[#D4AF37]" />
            </div>

            <div className="font-sans space-y-4 text-white/80 text-sm md:text-base font-light leading-relaxed">
              <p>
                As a leading premium cosmetic dentist practicing across Calicut and Malappuram, <span className="text-white font-semibold">Dr. Shabeer Ali Cholakkal</span> views clinical dentistry not simply as pathology management, but as a fine artistic medium.
              </p>
              <p>
                Having graduated with honors and trained under international masters in aesthetic dentistry, he has revolutionized smile makeover workflows. By integrating <span className="text-[#D4AF37] font-semibold">Digital Smile Design</span>, Dr. Shabeer creates porcelain veneers that are structurally healthy, perfectly aligned, and visually matched to the skin profile.
              </p>
              <p>
                "Every mouth has unique bio-geometry," Dr. Shabeer notes. "A smile shouldn't look synthetic. True luxury in dentistry is creating a smile that looks completely natural, radiant, and is delivered under the highest standards of pain-free clinical empathy."
              </p>
            </div>

            {/* Quote of Philosophy */}
            <div className="border-l-2 border-[#D4AF37] pl-6 py-1 bg-[#0B1220]/30 rounded-r-xl">
              <p className="font-serif italic text-white/90 text-sm md:text-base leading-relaxed">
                "We don't just change teeth. We revitalize personal presence, boost clinical health, and deliver the confidence that patients deserve. A true elite smile is a lifetime investment."
              </p>
              <span className="block font-sans text-xs tracking-widest text-[#D4AF37] font-bold uppercase mt-2">
                — DR. SHABEER ALI CHOLAKKAL
              </span>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-white/[0.05]">
              {highlights.map((item) => (
                <div key={item.title} className="space-y-2">
                  <div className="flex items-center space-x-2">
                    {item.icon}
                    <h4 className="font-serif text-sm font-bold text-white">{item.title}</h4>
                  </div>
                  <p className="font-sans text-xs text-[#A1A1AA] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
