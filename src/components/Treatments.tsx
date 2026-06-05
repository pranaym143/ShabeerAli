/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  Flame,
  Layers,
  Activity,
  Shield,
  Stethoscope,
  Heart,
  Smile,
  ArrowUpRight,
  Search,
  CheckCircle2,
  CalendarCheck
} from "lucide-react";
import { TREATMENTS, Treatment } from "../types";

// Dynamic icon mapping based on structural item parameters
const getTreatmentIcon = (iconName: string) => {
  const iconProps = { className: "w-6 h-6 text-[#D4AF37]" };
  switch (iconName) {
    case "Sparkles":
      return <Sparkles {...iconProps} />;
    case "Flame":
      return <Flame {...iconProps} className="w-6 h-6 text-[#0EA5E9]" />;
    case "Layers":
      return <Layers {...iconProps} />;
    case "Activity":
      return <Activity {...iconProps} className="w-6 h-6 text-[#0EA5E9]" />;
    case "Shield":
      return <Shield {...iconProps} />;
    case "Stethoscope":
      return <Stethoscope {...iconProps} className="w-6 h-6 text-[#0EA5E9]" />;
    case "Heart":
      return <Heart {...iconProps} />;
    case "Smile":
      return <Smile {...iconProps} />;
    default:
      return <Sparkles {...iconProps} />;
  }
};

export default function Treatments() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | "Cosmetic" | "General" | "Advanced">("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [focusedTreatment, setFocusedTreatment] = useState<string | null>(null);

  // Filter treatments by category & keyword
  const filteredTreatments = TREATMENTS.filter((item) => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories = [
    { value: "All", label: "All Treatments" },
    { value: "Cosmetic", label: "Cosmetic Artistry" },
    { value: "General", label: "General Wellness" },
    { value: "Advanced", label: "Advanced Therapeutics" }
  ];

  return (
    <section id="treatments" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-[10%] right-[-10%] w-[500px] h-[500px] bg-[#D4AF37]/[0.01] rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[550px] h-[550px] bg-[#0EA5E9]/[0.015] rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Title Block */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
          <div className="space-y-4 max-w-2xl">
            <span className="font-mono text-xs tracking-[0.25em] text-[#D4AF37] uppercase font-bold block">
              SIGNATURE CLINICAL SERVICES
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-white">
              Luxury Dental Services Custom Curated for You
            </h2>
            <p className="font-sans text-[#A1A1AA] text-sm md:text-base font-light">
              Explore cosmetic smile architecture and state-of-the-art general dentist procedures executed by Dr. Shabeer with surgical perfection.
            </p>
          </div>
          
          {/* Dynamic Search Box */}
          <div className="relative max-w-sm w-full md:w-80 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 group-focus-within:text-[#D4AF37] transition-colors" />
            <input
              type="text"
              placeholder="Search treatments..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-full bg-[#0B1220]/45 border border-white/[0.08] text-white text-xs font-sans tracking-wide tracking-wider focus:outline-none focus:border-[#D4AF37]/50 focus:ring-1 focus:ring-[#D4AF37]/20 transition-all duration-300"
            />
          </div>
        </div>

        {/* Category Pills Slider / Buttons */}
        <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-10 pb-4 border-b border-white/[0.04]">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => {
                setSelectedCategory(cat.value as any);
                setFocusedTreatment(null);
              }}
              className={`px-6 py-2.5 rounded-full font-sans text-xs font-bold tracking-wider uppercase transition-all duration-300 ${
                selectedCategory === cat.value
                  ? "bg-gradient-to-r from-[#D4AF37] to-[#D4AF37]/80 text-[#050505] shadow-lg shadow-amber-500/10"
                  : "bg-white/[0.02] border border-white/[0.05] text-[#A1A1AA] hover:text-white hover:bg-white/[0.06]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Treatments Cards Grid with AnimatePresence */}
        <motion.div
          id="treatment-cards-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filteredTreatments.map((treatment) => {
              const isFocused = focusedTreatment === treatment.id;

              return (
                <motion.div
                  key={treatment.id}
                  id={`treatment-card-${treatment.id}`}
                  className={`luxury-glass rounded-2xl border transition-all duration-500 overflow-hidden flex flex-col justify-between group cursor-pointer ${
                    isFocused
                      ? "border-[#D4AF37] shadow-xl shadow-amber-500/[0.04] bg-[#0B1220]/80 scale-[1.01]"
                      : "border-white/[0.05] hover:border-white/25 bg-[#0B1220]/40"
                  }`}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => setFocusedTreatment(isFocused ? null : treatment.id)}
                >
                  <div className="p-6 md:p-7 space-y-5">
                    {/* Top Row: Icon and Badge */}
                    <div className="flex items-center justify-between">
                      <div className="p-3 bg-white/[0.02] border border-white/[0.06] rounded-xl group-hover:bg-white/[0.04] transition-all duration-500">
                        {getTreatmentIcon(treatment.iconName)}
                      </div>
                      <span className={`font-mono text-[9px] tracking-widest uppercase px-2.5 py-1 rounded-full border font-bold ${
                        treatment.category === "Cosmetic"
                          ? "border-[#D4AF37]/20 bg-[#D4AF37]/5 text-[#D4AF37]"
                          : treatment.category === "Advanced"
                          ? "border-[#0EA5E9]/20 bg-[#0EA5E9]/5 text-[#0EA5E9]"
                          : "border-white/10 bg-white/5 text-white/60"
                      }`}>
                        {treatment.category}
                      </span>
                    </div>

                    {/* Card Description Elements */}
                    <div className="space-y-2">
                      <h3 className="font-serif text-lg font-bold text-white group-hover:text-[#D4AF37] transition-all duration-300 flex items-center justify-between">
                        <span>{treatment.title}</span>
                        <ArrowUpRight className="w-4 h-4 text-white/30 group-hover:text-[#D4AF37] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </h3>
                      <p className="font-sans text-white/60 text-xs leading-relaxed font-light">
                        {treatment.description}
                      </p>
                    </div>

                    {/* Expandable Highlight Section on focus or hover */}
                    <div className={`space-y-2 pt-2 border-t border-white/[0.05] transition-all duration-500 ${
                      isFocused ? "block opacity-100 max-h-40" : "hidden md:block opacity-40 group-hover:opacity-100 max-h-32"
                    }`}>
                      <span className="font-mono text-[10px] tracking-wider text-[#A1A1AA] font-bold block uppercase mb-1.5">
                        Clinical Highlights
                      </span>
                      {treatment.highlights.map((hlt) => (
                        <div key={hlt} className="flex items-center space-x-2 text-[11px] font-sans text-white/80">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0" />
                          <span className="font-light">{hlt}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions Bar of Card */}
                  <div className="p-4 bg-white/[0.02] border-t border-white/[0.04] flex items-center justify-between">
                    <span className="font-sans text-[10px] text-white/40 tracking-wider">
                      {isFocused ? "Click to collapse" : "Click to view details"}
                    </span>
                    <a
                      href="#book"
                      onClick={(e) => {
                        e.stopPropagation(); // prevent card close state
                      }}
                      className="flex items-center space-x-1.5 bg-white/[0.04] hover:bg-[#D4AF37] hover:text-[#050505] text-[#D4AF37] hover:border-transparent font-sans text-[10px] uppercase font-bold tracking-widest px-3 py-1.5 rounded-lg border border-[#D4AF37]/35 transition-all duration-300"
                    >
                      <CalendarCheck className="w-3.5 h-3.5" />
                      <span>Book Treatment</span>
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {filteredTreatments.length === 0 && (
            <div className="col-span-full py-12 text-center text-[#A1A1AA] font-sans font-light">
              No dental treatments matched your search phrase. Select another category search criteria.
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
