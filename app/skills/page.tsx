"use client";

import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SectionReveal from "@/components/SectionReveal";
import { skillGroups } from "@/lib/data";
import { Cpu, Network, Cloud, Brain, Wrench, Users } from "lucide-react";

// Map icons to the categories for a more advanced look
const categoryIcons: Record<string, React.ReactNode> = {
  "IT Hardware": <Cpu className="h-5 w-5" />,
  "Networking": <Network className="h-5 w-5" />,
  "Cloud Computing": <Cloud className="h-5 w-5" />,
  "AI & Emerging Tech": <Brain className="h-5 w-5" />,
  "Productivity & Tools": <Wrench className="h-5 w-5" />,
  "Professional": <Users className="h-5 w-5" />,
};

export default function SkillsPage() {
  return (
    <>
      <Header />
      <main className="relative min-h-screen pt-32 pb-20 overflow-hidden">
        
        {/* NEW: The HUD Background Layer */}
        <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
          <motion.div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
            style={{ backgroundImage: "url('/skills-bg.jpg')" }}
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
              <span className="h-2 w-2 rounded-full bg-neon animate-pulse" /> Capability Matrix
            </div>
            <h1 className="font-display text-4xl font-black sm:text-5xl">
              Technical <span className="gradient-text neon-text">Skills</span>
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-silver/70">
              Structured across hardware, networking, cloud, AI, and professional disciplines. Hover over the modules to initialize.
            </p>
          </SectionReveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((g, i) => (
              <SectionReveal key={g.title} delay={i * 0.05}>
                <motion.div 
                  whileHover={{ scale: 1.03, y: -5 }}
                  transition={{ duration: 0.3 }}
                  className="group relative h-full overflow-hidden glass rounded-2xl p-6 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,229,255,0.15)] hover:border-neon/40"
                >
                  {/* Hover Glow Line */}
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-neon to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Card Header */}
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-electric/10 text-neon group-hover:bg-neon group-hover:text-ink transition-colors duration-300">
                      {categoryIcons[g.title] || <Cpu className="h-5 w-5" />}
                    </div>
                    <h2 className="font-display text-lg font-bold text-silver group-hover:text-white transition-colors">
                      {g.title}
                    </h2>
                  </div>

                  {/* Skill Pills */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <span 
                        key={s} 
                        className="rounded-full bg-electric/5 px-3 py-1 text-xs text-silver/80 ring-1 ring-neon/20 transition-all duration-300 group-hover:bg-neon/10 group-hover:ring-neon/50 group-hover:text-neon cursor-default"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  {/* Decorative Tech Corner */}
                  <div className="absolute bottom-2 right-2 h-3 w-3 border-b border-r border-neon/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}