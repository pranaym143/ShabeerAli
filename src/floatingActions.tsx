/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, Calendar, Phone, ArrowUp } from "lucide-react";

export default function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const triggerScrollIndicator = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", triggerScrollIndicator);
    return () => window.removeEventListener("scroll", triggerScrollIndicator);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      id="floating-action-lounge"
      className="fixed bottom-6 right-6 z-40 flex flex-col items-center space-y-3"
    >
      <AnimatePresence>
        {/* Scroll To Top action button */}
        {showScrollTop && (
          <motion.button
            onClick={scrollToTop}
            className="p-3 rounded-full bg-[#0B1220]/90 backdrop-blur-md border border-white/10 text-white hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all shadow-xl cursor-pointer"
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            title="Scroll back to top of page"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating Telephone Quick Call */}
      <a
        href="tel:+917012368517"
        className="p-4 rounded-full bg-gradient-to-r from-[#0EA5E9] to-[#0170b0] text-white hover:scale-110 shadow-2xl transition-all duration-300 relative group flex items-center justify-center border border-sky-400/20"
        title="Immediate Clinic Direct Call"
      >
        <Phone className="w-5 h-5 fill-current" />
        <span className="absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-[#0B1220] border border-white/10 text-[10px] text-white tracking-widest font-sans uppercase font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-md">
          Direct Call Support
        </span>
      </a>

      {/* Primary Floating WhatsApp Coordinator */}
      <a
        href="https://wa.me/917012368517?text=Hello%20Dr.%20Shabeer%20Ali%20Dental%20Desk%2C%20I%20visited%20your%20personal%20brand%20website%20and%20would%20like%20to%20schedule%20a%20Premium%20Smile%20Design%20consultation."
        target="_blank"
        rel="noopener noreferrer"
        className="p-4 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white hover:scale-110 shadow-2xl transition-all duration-300 relative group flex items-center justify-center border border-emerald-400/20"
        title="Chat with Dr. Shabeer's Desk on WhatsApp"
      >
        {/* Pulsing ring indicator */}
        <span className="absolute -inset-1.5 rounded-full bg-emerald-500/20 animate-ping pointer-events-none" />
        
        <MessageSquare className="w-5 h-5 fill-current" />
        
        <span className="absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-[#0B1220] border border-white/10 text-[10px] text-[#D4AF37] tracking-widest font-sans uppercase font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-md">
          WhatsApp Dental Desk
        </span>
      </a>
    </div>
  );
}
