/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus, HelpCircle, MessageCircle } from "lucide-react";
import { FAQS } from "../types";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Background aesthetic glow */}
      <div className="absolute top-[30%] right-[-10%] w-[500px] h-[500px] bg-[#D4AF37]/[0.01] rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: FAQ Side Guide (Col Span 4) */}
          <div className="lg:col-span-4 space-y-6">
            <span className="font-mono text-xs tracking-[0.25em] text-[#D4AF37] uppercase font-bold block">
              CLINICAL FAQ ATELIER
            </span>
            <div className="space-y-4">
              <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight text-white leading-tight">
                Answers to Your Smile Queries
              </h2>
              <div className="w-12 h-[2px] bg-[#D4AF37]" />
            </div>
            <p className="font-sans text-[#A1A1AA] text-sm font-light leading-relaxed">
              Have deeper lingering questions regarding veneer materials, clinical lifetimes, or diagnostic costs? 
            </p>
            
            {/* Quick help desk banner */}
            <div className="p-6 rounded-2xl bg-white/[0.01] border border-white/[0.04] space-y-4">
              <h4 className="font-serif text-sm font-bold text-white flex items-center space-x-2">
                <HelpCircle className="w-4 h-4 text-[#D4AF37]" />
                <span>Immediate Assistance</span>
              </h4>
              <p className="font-sans text-xs text-[#A1A1AA] leading-relaxed">
                Chat directly with our administrative clinical desk to clarify schedules in Calicut or Malappuram.
              </p>
              <a
                href="https://wa.me/917012368517"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-sans font-bold text-[11px] tracking-wider uppercase py-3 rounded-xl transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-emerald-500 text-emerald-900" />
                <span>WhatsApp Coordinator</span>
              </a>
            </div>
          </div>

          {/* Right Column: Dynamic Accordion Panels (Col Span 8) */}
          <div className="lg:col-span-8 flex flex-col space-y-4">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;

              return (
                <div
                  key={idx}
                  id={`faq-item-${idx}`}
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? "bg-[#0B1220]/45 border-[#D4AF37]/50 shadow-xl"
                      : "bg-[#0B1220]/20 border-white/[0.03] hover:border-white/10"
                  }`}
                >
                  {/* Accordion Toggle Header */}
                  <button
                    onClick={() => toggleAccordion(idx)}
                    className="w-full text-left p-6 md:p-7 flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                  >
                    <span className="font-serif text-base md:text-lg font-bold text-white transition-colors duration-300 group-hover:text-[#D4AF37]">
                      {faq.question}
                    </span>
                    <span className={`p-2 rounded-full border transition-all ${
                      isOpen ? "border-[#D4AF37] text-[#D4AF37]" : "border-white/10 text-[#A1A1AA]"
                    }`}>
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  {/* Accordion Content Panel */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-7 md:px-7 md:pb-8 pt-0 border-t border-white/[0.04]">
                          <p className="font-sans text-xs md:text-sm text-[#A1A1AA] leading-relaxed font-light pt-4">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
