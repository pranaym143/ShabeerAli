/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Instagram, Youtube, Play, Users, MessageSquare, PlayCircle, Eye } from "lucide-react";

interface SocialPost {
  title: string;
  views: string;
  topic: string;
  platform: "instagram" | "youtube";
  imageUrl: string;
  duration?: string;
}

export default function ContentCreator() {
  const posts: SocialPost[] = [
    {
      title: "Myth Busting: Do Porcelain Veneers Damage Natural Teeth?",
      views: "150K views",
      topic: "Dental Veneers Education",
      platform: "instagram",
      imageUrl: "https://images.unsplash.com/photo-1461988313988-6623acc43e5a?q=80&w=400&auto=format&fit=crop", // high quality cosmetic portrait
      duration: "0:59 REEL"
    },
    {
      title: "How Digital Smile Design Restores Face Symmetry",
      views: "220K views",
      topic: "Digital Smile Designing",
      platform: "youtube",
      imageUrl: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=400&auto=format&fit=crop", // laboratory/dentistry screen
      duration: "8:15 VIDEO"
    },
    {
      title: "Ultimate 3-Step Routine to Maintain Teething Brightness",
      views: "98K views",
      topic: "Preventive Care Habits",
      platform: "instagram",
      imageUrl: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=400&auto=format&fit=crop", // clinical teeth cleaning vibe
      duration: "0:45 REEL"
    }
  ];

  return (
    <section id="creator" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Background radial accent */}
      <div className="absolute top-[40%] left-[-20%] w-[500px] h-[500px] bg-[#0EA5E9]/[0.012] rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header Block and Title Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-16">
          <div className="lg:col-span-7 space-y-4">
            <span className="font-mono text-xs tracking-[0.25em] text-[#D4AF37] uppercase font-bold block">
              DENTAL EDUCATOR & THOUGHT LEADER
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight">
              De-Mystifying Clinical Dentistry through Creative Media
            </h2>
            <p className="font-sans text-[#A1A1AA] text-sm md:text-base font-light">
              Dr. Shabeer is a prominent advocate of patient dental literacy. Through high-fidelity interactive reels and YouTube modules, he breaks down cosmetic myths to help patients make informed anatomical choices.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-wrap gap-4 justify-start lg:justify-end">
            <a
              href="https://instagram.com/dr_shabeer"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2.5 bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-pink-500/30 hover:border-pink-500 hover:bg-pink-600/10 text-white rounded-full py-3 px-6 text-xs font-sans font-bold uppercase tracking-wider transition-all duration-300"
            >
              <Instagram className="w-4 h-4 text-pink-400" />
              <span>Follow @dr_shabeer</span>
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2.5 bg-red-600/10 border border-red-500/30 hover:border-red-500 hover:bg-red-600/20 text-white rounded-full py-3 px-6 text-xs font-sans font-bold uppercase tracking-wider transition-all duration-300"
            >
              <Youtube className="w-4 h-4 text-red-500" />
              <span>YouTube Academy</span>
            </a>
          </div>
        </div>

        {/* Media Grid Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {posts.map((post, idx) => (
            <motion.div
              key={post.title}
              id={`creator-card-${idx}`}
              className="group luxury-glass rounded-2xl overflow-hidden border border-white/[0.04] flex flex-col justify-between"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
            >
              {/* Image Frame with Overlay Indicator */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#050505]">
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual shading film */}
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />

                {/* Floating metrics inside image frame */}
                <div className="absolute top-4 left-4 flex items-center space-x-1.5 bg-black/60 backdrop-blur-md border border-white/[0.08] px-2.5 py-1 rounded-md">
                  <Eye className="w-3.5 h-3.5 text-white/70" />
                  <span className="font-mono text-[9px] text-white/90 font-bold">{post.views}</span>
                </div>

                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-md text-[9px] font-mono font-bold tracking-widest text-[#D4AF37]">
                  {post.duration}
                </div>

                {/* Play Button Indicator in center */}
                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-3 bg-[#050505]/80 backdrop-blur-md border border-white/20 rounded-full text-white group-hover:text-[#D4AF37] group-hover:bg-[#050505] transition-all duration-300">
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                </span>
              </div>

              {/* Feed Text Information */}
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-sans text-[10px] tracking-wider uppercase text-[#D4AF37]/80 font-bold">
                    {post.topic}
                  </span>
                  
                  {post.platform === "instagram" ? (
                    <Instagram className="w-4 h-4 text-pink-400 opacity-60" />
                  ) : (
                    <Youtube className="w-4 h-4 text-red-500 opacity-60" />
                  )}
                </div>

                <h3 className="font-serif text-base font-bold text-white leading-snug group-hover:text-[#D4AF37] transition-all duration-300">
                  {post.title}
                </h3>
              </div>

              {/* CTA link border at bottom */}
              <div className="px-6 py-4 border-t border-white/[0.04] bg-white/[0.01] flex items-center justify-between">
                <span className="font-sans text-[10px] text-white/30 uppercase tracking-widest font-bold">
                  Click to visit channel
                </span>
                <span className="font-sans text-[10px] text-[#D4AF37] font-semibold flex items-center gap-1 group-hover:underline">
                  Watch Video ↗
                </span>
              </div>
            </motion.div>
          ))}

        </div>

        {/* Integrated follow counters */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 border-t border-white/[0.04]">
          <div className="text-center md:text-left space-y-1">
            <span className="font-serif text-xl md:text-2xl font-bold text-white">@dr_shabeer</span>
            <p className="font-sans text-[10px] uppercase text-[#A1A1AA] tracking-widest">Official Handle</p>
          </div>
          <div className="text-center md:text-left space-y-1">
            <span className="font-serif text-xl md:text-2xl font-bold text-[#D4AF37]">15K+</span>
            <p className="font-sans text-[10px] uppercase text-[#A1A1AA] tracking-widest">Total Community</p>
          </div>
          <div className="text-center md:text-left space-y-1">
            <span className="font-serif text-xl md:text-2xl font-bold text-white">Weekly</span>
            <p className="font-sans text-[10px] uppercase text-[#A1A1AA] tracking-widest">Myth Busting Reels</p>
          </div>
          <div className="text-center md:text-left space-y-1">
            <span className="font-serif text-xl md:text-2xl font-bold text-[#0EA5E9]">Kerala</span>
            <p className="font-sans text-[10px] uppercase text-[#A1A1AA] tracking-widest">Awareness Campaigns</p>
          </div>
        </div>

      </div>
    </section>
  );
}
