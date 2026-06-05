/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, Quote, ChevronLeft, ChevronRight, Play, X, Heart, Sparkles, Volume2 } from "lucide-react";
import { TESTIMONIALS } from "../types";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [activeVideoTitle, setActiveVideoTitle] = useState("");

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const openVideoReview = (title: string) => {
    setActiveVideoTitle(title);
    setIsVideoModalOpen(true);
  };

  return (
    <section id="testimonials" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-[10%] left-[-15%] w-[500px] h-[500px] bg-[#0EA5E9]/[0.02] rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-15%] w-[500px] h-[500px] bg-[#D4AF37]/[0.015] rounded-full blur-[155px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Title Unit */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="font-mono text-xs tracking-[0.25em] text-[#D4AF37] uppercase font-bold">
            PATIENT CHRONICLES
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-white">
            Stories of Life-Changing Confidence
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-4" />
          <p className="font-sans text-[#A1A1AA] text-sm font-light">
            Read letters of gratitude and view cinematic diaries from elite corporate leaders, healthcare professionals, and global travelers who put trust in Dr. Shabeer.
          </p>
        </div>

        {/* Unified Layout: Carousel on Left, Video Testimonial Card on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Column 1: Carousel Reviews (Col Span 7) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="relative min-h-[300px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  className="luxury-glass p-8 md:p-12 rounded-3xl border border-white/[0.05] relative space-y-6 w-full"
                  initial={{ opacity: 0, scale: 0.96, x: 20 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.96, x: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  {/* Backdrop glowing emblem */}
                  <Quote className="absolute right-8 top-8 w-24 h-24 text-white/[0.01] pointer-events-none" />

                  {/* Stars Rating Row */}
                  <div className="flex items-center space-x-1">
                    {[...Array(TESTIMONIALS[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
                    ))}
                  </div>

                  {/* Main Quote Text */}
                  <p className="font-serif text-white/90 text-[15px] md:text-lg leading-relaxed italic">
                    "{TESTIMONIALS[currentIndex].review}"
                  </p>

                  {/* Client Signature Credits */}
                  <div className="flex items-center justify-between pt-6 border-t border-white/[0.05]">
                    <div>
                      <h4 className="font-serif text-base font-bold text-white">
                        {TESTIMONIALS[currentIndex].name}
                      </h4>
                      <p className="font-sans text-xs text-[#A1A1AA]">
                        {TESTIMONIALS[currentIndex].location}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="font-sans text-[10px] tracking-wider uppercase text-[#D4AF37] font-bold px-3 py-1 bg-[#D4AF37]/5 border border-[#D4AF37]/10 rounded-full">
                        {TESTIMONIALS[currentIndex].treatment}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Carousel Controls Buttons */}
            <div className="flex items-center space-x-4">
              <button
                id="testimonial-prev"
                onClick={prevTestimonial}
                className="p-3 rounded-full bg-white/[0.02] border border-white/[0.05] text-[#A1A1AA] hover:text-[#D4AF37] hover:border-[#D4AF37]/50 hover:bg-white/[0.06] transition-all cursor-pointer"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="font-sans text-xs text-white/40 tracking-widest">
                0{currentIndex + 1} <span className="text-[#D4AF37]">/</span> 0{TESTIMONIALS.length}
              </div>
              <button
                id="testimonial-next"
                onClick={nextTestimonial}
                className="p-3 rounded-full bg-white/[0.02] border border-white/[0.05] text-[#A1A1AA] hover:text-[#D4AF37] hover:border-[#D4AF37]/50 hover:bg-white/[0.06] transition-all cursor-pointer"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Column 2: Elegant Video Review Placeholders with Click Trigger (Col Span 5) */}
          <div className="lg:col-span-5">
            <div className="relative group rounded-3xl overflow-hidden border border-white/[0.08] bg-[#0B1220]/40 p-2.5 shadow-2xl">
              <div className="absolute inset-1.5 border border-[#D4AF37]/25 rounded-2xl z-10 pointer-events-none" />
              
              {/* Patient thumbnail background */}
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-slate-900">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop" // happy talking professional
                  alt="Patient Video testimonial thumbnail"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Dark shading layer */}
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />

                {/* Pulsating Play Symbol */}
                <button
                  onClick={() => openVideoReview("Naila's Veneers Journey")}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70px] h-[70px] bg-[#D4AF37] hover:bg-[#0EA5E9] text-[#050505] rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 transform group-hover:scale-110 cursor-pointer"
                  aria-label="Play video review diary"
                >
                  <Play className="w-6 h-6 fill-current ml-1" />
                </button>

                {/* Caption Tag */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-10">
                  <div className="luxury-glass px-3 py-1 rounded-lg border border-white/10 flex items-center space-x-1.5">
                    <Heart className="w-3 h-3 text-red-500 fill-red-500" />
                    <span className="font-sans text-[10px] text-white font-semibold">Video Diary: Natural Veneers</span>
                  </div>
                  <span className="font-mono text-[9px] text-white/50 tracking-widest bg-black/60 px-2 py-0.5 rounded">
                    1:42 MIN
                  </span>
                </div>
              </div>
            </div>
            
            <p className="font-sans text-center text-xs text-[#A1A1AA] mt-4 font-light">
              Click thumbnail above to preview patient's journey and smile reveal video diaries.
            </p>
          </div>

        </div>
      </div>

      {/* Cinematic Video Review Modal Popup */}
      <AnimatePresence>
        {isVideoModalOpen && (
          <motion.div
            id="video-player-modal"
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="max-w-3xl w-full bg-[#0B1220] rounded-3xl border border-[#D4AF37]/30 shadow-2xl relative overflow-hidden flex flex-col">
              
              {/* Header inside modal */}
              <div className="p-4 bg-white/[0.02] border-b border-white/[0.05] flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                  <span className="font-serif text-sm font-semibold text-white">
                    Patient Video Diary — {activeVideoTitle}
                  </span>
                </div>
                <button
                  onClick={() => setIsVideoModalOpen(false)}
                  className="p-2 rounded-full bg-white/[0.04] text-white/60 hover:text-white hover:bg-white/[0.1] transition-colors"
                  aria-label="Close video modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* The Video Workspace simulation - animated and hyperrealistic */}
              <div className="relative aspect-[16/9] w-full bg-black flex items-center justify-center overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=900&auto=format&fit=crop"
                  alt="talking video"
                  className="w-full h-full object-cover opacity-80"
                  referrerPolicy="no-referrer"
                />

                {/* Subtitle Teletext overlay */}
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-[85%] text-center bg-black/75 px-5 py-3 rounded-lg border border-white/5 z-20">
                  <p className="font-sans text-xs md:text-sm text-white font-medium leading-relaxed">
                    "...I had always felt insecure laughing at meetings. Dr. Shabeer designed my porcelain veneers, and the results completely exceeded my dreams! I finally have my confidence back."
                  </p>
                </div>

                {/* Fake timeline scrub bar */}
                <div className="absolute bottom-0 left-0 w-full h-1.5 bg-white/20">
                  <div className="w-[62%] h-full bg-[#D4AF37] relative">
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow border border-[#D4AF37]" />
                  </div>
                </div>

                {/* Playback action items overlay */}
                <div className="absolute top-4 left-4 z-10 flex space-x-2">
                  <span className="font-mono text-[9px] tracking-widest text-[#D4AF37] bg-black/60 px-3 py-1 rounded">
                    • STREAM LIVE HD
                  </span>
                </div>

                {/* Dynamic rotating ambient blur behind patient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
              </div>

              {/* Control panel of modal */}
              <div className="p-4 bg-white/[0.02] flex items-center justify-between text-xs font-mono text-[#A1A1AA]">
                <div className="flex items-center space-x-3">
                  <span className="text-[#D4AF37] flex items-center gap-1">
                    <Volume2 className="w-4 h-4 text-[#D4AF37]" />
                    Muted for preview
                  </span>
                </div>
                <span>01:03 / 01:42</span>
                <span className="text-white/40">Dr. Shabeer Ali Smile Method™</span>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
