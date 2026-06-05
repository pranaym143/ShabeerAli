/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Calendar, BadgeCheck, Eye, EyeOff, RotateCcw } from "lucide-react";
import { IMAGES } from "../types";

interface CaseItem {
  id: string;
  title: string;
  category: string;
  beforeUrl: string;
  afterUrl: string;
  findings: string;
  restorations: string[];
  duration: string;
}

const CASES: CaseItem[] = [
  {
    id: "case-1",
    title: "Signature Porcelain Makeover",
    category: "Full Mouth Veneers",
    beforeUrl: IMAGES.beforeSmile,
    afterUrl: IMAGES.perfectSmile,
    findings: "Mismatched central incisors, mild microdontia, and enamel discolouration corrected to achieve golden facial ratio symmetry.",
    restorations: ["8 Upper Micro-Veneers", "Gingival Alignment Laser Therapy", "Dynamic Aesthetic Assessment"],
    duration: "2 Sessions (7 Days total)"
  },
  {
    id: "case-2",
    title: "Diastema Alignment & Glow",
    category: "Diastema Closure & Bleaching",
    beforeUrl: IMAGES.case2BeforeSmile,
    afterUrl: IMAGES.case2AfterSmile,
    findings: "Severe central diastema (gap) and lateral spacing with dark yellow tones. Solved using direct structural layering composites.",
    restorations: ["Composite Direct Layering", "Full Arch Power Laser Bleaching", "Premium Edge Refining"],
    duration: "1 Session (4 Hours total)"
  }
];

export default function Transformations() {
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isRevealed, setIsRevealed] = useState(false); // force show complete before or after

  const currentCase = CASES[activeCaseIndex];

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  return (
    <section id="gallery" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-[30%] left-[5%] w-[450px] h-[450px] bg-[#D4AF37]/[0.015] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[30%] right-[5%] w-[500px] h-[500px] bg-[#0EA5E9]/[0.015] rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Title Group */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="font-mono text-xs tracking-[0.25em] text-[#D4AF37] uppercase font-bold">
            SMILE TRANSFORMATIONS
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-white">
            Digital Smile Masterpieces
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-4" />
          <p className="font-sans text-[#A1A1AA] text-sm font-light">
            Slide or drag the divider bar to compare genuine clinical before-and-after results crafted by Dr. Shabeer Ali. Notice the structural symmetry and lifelike light reflections.
          </p>
        </div>

        {/* Case Toggle Selector */}
        <div className="flex justify-center items-center space-x-3 mb-12">
          {CASES.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveCaseIndex(idx);
                setSliderPosition(50);
                setIsRevealed(false);
              }}
              className={`px-5 py-2.5 rounded-full font-sans text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                activeCaseIndex === idx
                  ? "bg-white/[0.08] text-white border border-[#D4AF37]"
                  : "bg-white/[0.01] border border-white/[0.04] text-[#A1A1AA] hover:text-white"
              }`}
            >
              Case {idx + 1}: {item.title}
            </button>
          ))}
        </div>

        {/* Active Case Screen Details & Slider Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Column 1: Case Diagnostics & Info Details (Col Span 5) */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentCase.id}
              id={`case-details-${currentCase.id}`}
              className="lg:col-span-5 space-y-6"
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 25 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center space-x-2 bg-[#D4AF37]/5 border border-[#D4AF37]/20 px-3 py-1 rounded-full text-[#D4AF37]">
                <Sparkles className="w-4 h-4" />
                <span className="font-sans text-[10px] uppercase font-bold tracking-wider">
                  {currentCase.category}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-serif text-2xl md:text-3xl font-bold text-white">
                  {currentCase.title}
                </h3>
                <span className="font-sans text-xs text-[#A1A1AA] flex items-center gap-1.5 font-light">
                  <Calendar className="w-4 h-4 text-[#D4AF37]" />
                  Treatment Timeline: <strong className="text-white font-medium">{currentCase.duration}</strong>
                </span>
              </div>

              <div className="space-y-4 pt-4 border-t border-white/[0.05]">
                <div className="space-y-1">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold block">
                    Diagnostic Findings
                  </span>
                  <p className="font-sans text-[#A1A1AA] text-sm font-light leading-relaxed">
                    {currentCase.findings}
                  </p>
                </div>

                <div className="space-y-2 pt-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold block mb-1">
                    Delivered Masterpiece Procedures
                  </span>
                  {currentCase.restorations.map((rest, index) => (
                    <div key={index} className="flex items-center space-x-2.5">
                      <BadgeCheck className="w-4 h-4 text-[#0EA5E9] flex-shrink-0" />
                      <span className="font-sans text-xs text-white/90 font-light">{rest}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Slider Controls Utility */}
              <div className="pt-6 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => {
                    setSliderPosition(100);
                    setIsRevealed(true);
                  }}
                  className="flex items-center space-x-1.5 bg-white/[0.02] hover:bg-white/[0.08] text-white font-sans text-[11px] font-bold uppercase tracking-wider px-4 py-2 rounded-lg border border-white/[0.08] transition-all"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Reveal Before</span>
                </button>
                <button
                  onClick={() => {
                    setSliderPosition(0);
                    setIsRevealed(true);
                  }}
                  className="flex items-center space-x-1.5 bg-white/[0.02] hover:bg-white/[0.08] text-white font-sans text-[11px] font-bold uppercase tracking-wider px-4 py-2 rounded-lg border border-white/[0.08] transition-all"
                >
                  <EyeOff className="w-3.5 h-3.5" />
                  <span>Reveal After</span>
                </button>
                {isRevealed && (
                  <button
                    onClick={() => {
                      setSliderPosition(50);
                      setIsRevealed(false);
                    }}
                    className="flex items-center space-x-1 bg-white/[0.02] hover:bg-white/[0.08] text-[#D4AF37] font-sans text-[11px] font-bold uppercase py-2 px-3 rounded-lg border border-white/[0.08] transition-all"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Column 2: The Interactive Before/After Workspace (Col Span 7) */}
          <div className="lg:col-span-7 flex justify-center">
            <div className="relative w-full max-w-[550px] aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden border border-white/[0.08] bg-[#0B1220] select-none shadow-2xl">
              
              {/* After Image Container (Full size, always shows in back) */}
              <img
                src={currentCase.afterUrl}
                alt="After transformation"
                className="absolute inset-0 w-full h-full object-cover rounded-2xl pointer-events-none"
                referrerPolicy="no-referrer"
              />
              {/* After Frame Badge */}
              <div className="absolute bottom-4 right-4 bg-emerald-500/90 backdrop-blur-md text-white font-mono text-[9px] font-bold tracking-widest px-3 py-1.5 rounded-full z-10 uppercase select-none border border-emerald-400/20">
                Aesthetic AFTER
              </div>

              {/* Before Image Container (Sits on top & gets clipped on right based on slider position) */}
              <div
                className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
              >
                <img
                  src={currentCase.beforeUrl}
                  alt="Before transformation"
                  className="absolute inset-0 w-full h-full object-cover rounded-2xl pointer-events-none"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Before Frame Badge */}
              <div className="absolute bottom-4 left-4 bg-[#D4AF37]/90 backdrop-blur-md text-[#050505] font-mono text-[9px] font-bold tracking-widest px-3 py-1.5 rounded-full z-10 uppercase select-none border border-amber-400/20">
                BEFORE Outcome
              </div>

              {/* Range Input Slider (Deploys transparent overlay catching touch drag) */}
              <input
                type="range"
                min="0"
                max="100"
                value={sliderPosition}
                onChange={handleSliderChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-25"
                aria-label="Before and After smile comparison divider bar"
              />

              {/* Visible Divider Handle Line & Interactive Glow Circle */}
              <div
                className="absolute top-0 bottom-0 w-[2px] bg-[#D4AF37]/80 pointer-events-none z-20"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#050505] border-2 border-[#D4AF37] flex items-center justify-between px-1.5 shadow-xl">
                  {/* Subtle navigation triangles */}
                  <span className="text-[9px] text-[#A1A1AA] font-bold">◀</span>
                  <span className="text-[9px] text-[#A1A1AA] font-bold">▶</span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
