"use client";

import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SectionReveal from "@/components/SectionReveal";
import { Award, Lock, ShieldCheck, ExternalLink } from "lucide-react";

// When you get a real certificate, fill in this array and change "locked" to false!
const certifications: any[] = [
  // Example of how to add one in the future:
  // {
  //   title: "Google IT Support Professional",
  //   issuer: "Google / Coursera",
  //   date: "Dec 2024",
  //   link: "https://coursera.org/verify/...",
  //   locked: false
  // },
];

export default function CertificationsPage() {
  return (
    <>
      <Header />
      <main className="relative min-h-screen pt-32 pb-20 overflow-hidden">
        
        {/* NEW: The HUD Background Layer */}
        <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
          <motion.div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
            style={{ backgroundImage: "url('/certs-bg.jpg')" }}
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

        <div className="mx-auto max-w-6xl px-4 relative z-10">
          <SectionReveal>
            <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-neon mb-4">
              <span className="h-2 w-2 rounded-full bg-neon animate-pulse" /> Credential Vault
            </div>
            <h1 className="font-display text-4xl font-black sm:text-5xl">
              Certifications & <span className="gradient-text neon-text">Achievements</span>
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-silver/70">
              Verified certificates and industry credentials will be decrypted and displayed here as they are completed.
            </p>
          </SectionReveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            
            {/* Render actual certifications if they exist */}
            {certifications.map((cert, i) => (
              <SectionReveal key={i} delay={i * 0.1}>
                <motion.div 
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="group relative flex h-full flex-col overflow-hidden glass rounded-2xl p-6 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,229,255,0.2)] hover:border-neon/50"
                >
                  <div className="flex items-start justify-between">
                    <div className="p-3 rounded-xl bg-neon/10 text-neon ring-1 ring-neon/30">
                      <Award className="h-6 w-6" />
                    </div>
                    <ShieldCheck className="h-5 w-5 text-green-400 opacity-70" />
                  </div>
                  <h2 className="mt-5 text-base font-bold text-white">{cert.title}</h2>
                  <p className="mt-1 text-xs text-silver/70">{cert.issuer}</p>
                  
                  <div className="mt-auto pt-6 flex items-center justify-between border-t border-white/10">
                    <span className="font-mono text-[10px] text-neon/80">{cert.date}</span>
                    <a href={cert.link} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-[11px] font-bold text-neon hover:underline">
                      Verify <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </motion.div>
              </SectionReveal>
            ))}

            {/* If there are no certifications, show the locked placeholders */}
            {certifications.length === 0 && (
              <>
                {[1, 2, 3, 4, 5, 6].map((_, i) => (
                  <SectionReveal key={i} delay={i * 0.05}>
                    <div className="group relative flex h-full flex-col overflow-hidden glass rounded-2xl p-6 border-dashed border-white/20 opacity-70 transition-all duration-300 hover:opacity-100 hover:border-neon/40">
                      {/* Hover Glow */}
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-neon/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      
                      <div className="flex items-start justify-between">
                        <div className="p-3 rounded-xl bg-ink/50 text-silver/30 ring-1 ring-white/10 group-hover:text-neon/50 group-hover:ring-neon/20 transition-all">
                          <Lock className="h-6 w-6" />
                        </div>
                        <span className="font-mono text-[10px] text-silver/30">LOCKED</span>
                      </div>
                      
                      <div className="mt-5 space-y-2">
                        <div className="h-4 w-3/4 bg-white/5 rounded animate-pulse" />
                        <div className="h-3 w-1/2 bg-white/5 rounded animate-pulse" />
                      </div>
                      
                      <div className="mt-auto pt-6 flex items-center justify-between border-t border-white/5">
                        <div className="h-2 w-16 bg-white/5 rounded animate-pulse" />
                        <div className="h-2 w-12 bg-white/5 rounded animate-pulse" />
                      </div>
                    </div>
                  </SectionReveal>
                ))}
              </>
            )}
            
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}