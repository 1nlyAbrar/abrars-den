"use client";

import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SectionReveal from "@/components/SectionReveal";
import { timeline } from "@/lib/data";
import { Briefcase, GraduationCap, Award } from "lucide-react";

export default function ExperiencePage() {
  return (
    <>
      <Header />
      <main className="relative min-h-screen pt-32 pb-20 overflow-hidden">
        
        {/* NEW: The HUD Background Layer */}
        <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
          <motion.div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
            style={{ backgroundImage: "url('/experience-bg.jpg')" }}
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/40 to-ink" />
          
          <motion.div 
            className="absolute left-0 right-0 h-[2px] bg-neon/40 shadow-[0_0_30px_#00E5FF]"
            animate={{ top: ["0%", "100%"] }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          />
        </div>

        <div className="mx-auto max-w-4xl px-4 relative z-10">
          <SectionReveal>
            <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-neon mb-4">
              <span className="h-2 w-2 rounded-full bg-neon animate-pulse" /> Career Timeline
            </div>
            <h1 className="font-display text-4xl font-black sm:text-5xl">
              Experience & <span className="gradient-text neon-text">Education</span>
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-silver/70">
              A chronological log of my professional roles, freelance work, and academic milestones.
            </p>
          </SectionReveal>

          <div className="relative mt-16 border-l-2 border-neon/20 pl-6 md:pl-10">
            
            {/* Glowing moving light on the timeline line */}
            <motion.div 
              className="absolute left-[-1px] top-0 w-[2px] h-32 bg-gradient-to-b from-transparent via-neon to-transparent shadow-[0_0_15px_#00E5FF]"
              animate={{ top: ["0%", "100%"] }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />

            {timeline.map((t, i) => (
              <SectionReveal key={i} delay={i * 0.1}>
                <div className="relative mb-12">
                  
                  {/* Glowing Timeline Node */}
                  <span className="absolute -left-[35px] md:-left-[51px] top-4 flex h-5 w-5 items-center justify-center">
                    <span className="absolute h-full w-full rounded-full bg-neon/30 animate-ping" />
                    <span className="relative grid h-3 w-3 place-items-center rounded-full bg-neon shadow-[0_0_15px_#00E5FF]" />
                  </span>

                  {/* Card */}
                  <motion.div 
                    whileHover={{ scale: 1.01, x: 5 }}
                    transition={{ duration: 0.3 }}
                    className="group relative glass rounded-2xl p-6 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,229,255,0.1)] hover:border-neon/40"
                  >
                    {/* Hover Top Glow */}
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-neon to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-t-2xl" />

                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h3 className="text-base font-bold text-silver group-hover:text-white transition-colors">
                          {t.role}
                        </h3>
                        <p className="text-sm font-medium text-neon/80 mt-1">{t.org}</p>
                      </div>
                      
                      <div className="flex flex-col items-end gap-2">
                        <span className="rounded-full bg-electric/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-neon ring-1 ring-neon/30">
                          {t.type}
                        </span>
                        <p className="font-mono text-[11px] text-silver/50">{t.period}</p>
                      </div>
                    </div>

                    {t.detail && (
                      <p className="mt-4 text-sm leading-relaxed text-silver/70 border-t border-white/10 pt-4">
                        {t.detail}
                      </p>
                    )}

                    {/* Decorative Icon based on type */}
                    <div className="absolute bottom-4 right-4 opacity-10 group-hover:opacity-30 transition-opacity duration-300 pointer-events-none">
                      {t.type.toLowerCase() === "work" ? <Briefcase className="h-12 w-12 text-neon" /> : 
                       t.type.toLowerCase() === "freelance" ? <Award className="h-12 w-12 text-neon" /> :
                       <GraduationCap className="h-12 w-12 text-neon" />}
                    </div>

                  </motion.div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}