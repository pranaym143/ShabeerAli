/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, Phone, Mail, MapPin, CheckCircle, Sparkles, AlertCircle } from "lucide-react";
import { CLINIC_LOCATIONS } from "../types";

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    clinic: "Calicut",
    treatment: "Smile Design",
    date: "",
    notes: ""
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const treatmentsList = [
    "Smile Design Mockups",
    "Porcelain Dental Veneers",
    "Teeth Laser Whitening",
    "Microscope Root Canal",
    "Aesthetic Dental Fillings",
    "General Comprehensive Care",
    "Airflow Preventive Cleaning",
    "Cosmetic Contouring Procedures"
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple verification
    if (!formData.name.trim() || !formData.phone.trim()) {
      setErrorMessage("Please complete your Name and Booking Phone Number.");
      return;
    }
    
    setErrorMessage("");
    setIsSubmitted(true);
  };

  return (
    <section id="book" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-[20%] left-[-15%] w-[600px] h-[600px] bg-[#0EA5E9]/[0.015] rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-15%] w-[600px] h-[600px] bg-[#D4AF37]/[0.015] rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Direct Call Support, Work Hours, Locations (Col Span 5) */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-4">
              <span className="font-mono text-xs tracking-[0.25em] text-[#D4AF37] uppercase font-bold block">
                ATELIER SCHEDULING
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight">
                Your Best Smile Starts Here
              </h2>
              <div className="w-16 h-[2.5px] bg-[#D4AF37]" />
              <p className="font-sans text-[#A1A1AA] text-sm md:text-base font-light leading-relaxed">
                Experience modern cosmetic dentistry delivered with care, precision, and confidence. Book your customized consultation, design preview session, or dental checkup.
              </p>
            </div>

            {/* Quick Contact Info Cards */}
            <div className="space-y-6">
              
              <div className="flex space-x-4 items-start">
                <div className="p-3 bg-[#0B1220] border border-white/[0.08] rounded-xl text-[#D4AF37]">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider">
                    Direct Booking Hotline
                  </h4>
                  <a
                    href="tel:+917012368517"
                    className="font-sans text-xl font-semibold text-[#D4AF37] hover:underline"
                  >
                    +91 70123 68517
                  </a>
                  <p className="font-sans text-xs text-white/40">Calls/WhatsApp handled by our concierge desk</p>
                </div>
              </div>

              <div className="space-y-4 pt-6 border-t border-white/[0.04]">
                <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#0EA5E9]" />
                  Locations & Consulting Days
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {CLINIC_LOCATIONS.map((loc) => (
                    <div key={loc.city} className="p-4 rounded-xl bg-white/[0.01] border border-white/[0.04]">
                      <span className="font-serif font-bold text-[#D4AF37] text-sm">{loc.city} Clinic</span>
                      <p className="font-sans text-[11px] text-[#A1A1AA] mt-1 leading-relaxed">
                        {loc.address}
                      </p>
                      <span className="font-mono text-[9px] text-white/50 block mt-2">
                        {loc.days} | {loc.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Dynamic Form Workspace (Col Span 7) */}
          <div className="lg:col-span-7">
            <div className="luxury-glass p-8 md:p-10 rounded-3xl border border-[#D4AF37]/20 shadow-2xl relative overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#D4AF37] via-[#0EA5E9] to-transparent" />
              
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    id="booking-form"
                    onSubmit={handleFormSubmit}
                    className="space-y-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="pb-2">
                      <h3 className="font-serif text-xl font-bold text-white">
                        Digital Consultation Briefing
                      </h3>
                      <p className="font-sans text-xs text-[#A1A1AA]">
                        Fill out your requests and our studio will secure your executive tier dental slot.
                      </p>
                    </div>

                    {errorMessage && (
                      <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-xs flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 flex-shrink-0" />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="font-sans text-[11px] font-bold text-[#A1A1AA] uppercase tracking-wider block">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          placeholder="Dr. / Mr. / Ms. Name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-xl bg-[#050505]/60 border border-white/[0.08] text-white font-sans text-xs focus:outline-none focus:border-[#D4AF37]/50"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="font-sans text-[11px] font-bold text-[#A1A1AA] uppercase tracking-wider block">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          placeholder="e.g. +91 98765 43210"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-xl bg-[#050505]/60 border border-white/[0.08] text-white font-sans text-xs focus:outline-none focus:border-[#D4AF37]/50"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="font-sans text-[11px] font-bold text-[#A1A1AA] uppercase tracking-wider block">
                          Atelier Lounge / City
                        </label>
                        <select
                          name="clinic"
                          value={formData.clinic}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-xl bg-[#050505]/60 border border-white/[0.08] text-white font-sans text-xs focus:outline-none focus:border-[#D4AF37]/50"
                        >
                          <option value="Calicut">Calicut Atelier (Mavoor Rd)</option>
                          <option value="Malappuram">Malappuram Lounge (KM Junction)</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="font-sans text-[11px] font-bold text-[#A1A1AA] uppercase tracking-wider block">
                          Primary Service Choice
                        </label>
                        <select
                          name="treatment"
                          value={formData.treatment}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-xl bg-[#050505]/60 border border-white/[0.08] text-white font-sans text-xs focus:outline-none focus:border-[#D4AF37]/50"
                        >
                          {treatmentsList.map((tr) => (
                            <option key={tr} value={tr}>
                              {tr}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="font-sans text-[11px] font-bold text-[#A1A1AA] uppercase tracking-wider block">
                          Desired Date
                        </label>
                        <input
                          type="date"
                          name="date"
                          value={formData.date}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-xl bg-[#050505]/60 border border-white/[0.08] text-white font-sans text-xs focus:outline-none focus:border-[#D4AF37]/50"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="font-sans text-[11px] font-bold text-[#A1A1AA] uppercase tracking-wider block">
                          Contact Preference
                        </label>
                        <div className="flex items-center space-x-4 h-11">
                          <label className="flex items-center space-x-2 text-xs font-sans text-white/80 cursor-pointer">
                            <input
                              type="radio"
                              name="preference"
                              defaultChecked
                              className="accent-[#D4AF37]"
                            />
                            <span>WhatsApp</span>
                          </label>
                          <label className="flex items-center space-x-2 text-xs font-sans text-white/80 cursor-pointer">
                            <input
                              type="radio"
                              name="preference"
                              className="accent-[#D4AF37]"
                            />
                            <span>Direct Call</span>
                          </label>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="font-sans text-[11px] font-bold text-[#A1A1AA] uppercase tracking-wider block">
                        Notes & Clinical Specifications
                      </label>
                      <textarea
                        name="notes"
                        rows={3}
                        placeholder="Mention any dental history, aesthetics ambitions, or concerns..."
                        value={formData.notes}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl bg-[#050505]/60 border border-white/[0.08] text-white font-sans text-xs focus:outline-none focus:border-[#D4AF37]/50 resize-none"
                      />
                    </div>

                    <button
                      id="booking-submit-btn"
                      type="submit"
                      className="w-full bg-gradient-to-r from-[#D4AF37] to-[#D4AF37]/90 hover:brightness-110 text-[#050505] font-sans font-bold text-xs uppercase tracking-widest py-4 rounded-xl transition-all shadow-lg hover:-translate-y-0.5 cursor-pointer"
                    >
                      Secure Premium Consultation Slot
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    id="booking-success-piston"
                    className="py-12 text-center space-y-6 flex flex-col items-center"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 w-fit">
                      <CheckCircle className="w-12 h-12" />
                    </div>

                    <div className="space-y-2 max-w-md">
                      <h3 className="font-serif text-2xl font-bold text-white">
                        Consultation Secured
                      </h3>
                      <p className="font-sans text-sm text-[#A1A1AA] leading-relaxed font-light">
                        Thank you, <strong className="text-[#D4AF37] font-semibold">{formData.name}</strong>. 
                        Your aesthetic brief for <strong className="text-white">{formData.treatment}</strong> at our <strong className="text-white">{formData.clinic} Atelier</strong> has been dispatched.
                      </p>
                    </div>

                    {/* Timeline feedback widget */}
                    <div className="p-4 rounded-2xl bg-white/[0.01] border border-white/[0.04] max-w-sm w-full divide-y divide-white/[0.04] text-left">
                      <div className="pb-3 flex justify-between items-center text-xs text-white/50">
                        <span>Expected Response:</span>
                        <strong className="text-semibold text-emerald-400 uppercase tracking-wider font-mono">15 Mins Or Less</strong>
                      </div>
                      <div className="pt-3 flex justify-between items-center text-xs text-white/50">
                        <span>Lounge Coordinator:</span>
                        <strong className="text-semibold text-white">Dr. Shabeer Admin Desk</strong>
                      </div>
                    </div>

                    <p className="font-sans text-[11px] text-white/40 italic">
                      A calendar notification has been synced. Need immediate help? Call us at +91 70123 68517.
                    </p>

                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          name: "",
                          phone: "",
                          email: "",
                          clinic: "Calicut",
                          treatment: "Smile Design",
                          date: "",
                          notes: ""
                        });
                      }}
                      className="font-sans text-xs tracking-wider uppercase underline text-[#D4AF37] hover:text-white transition-colors"
                    >
                      Schedule another booking
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
