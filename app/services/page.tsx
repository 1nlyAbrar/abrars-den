"use client";

import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SectionReveal from "@/components/SectionReveal";
import { services } from "@/lib/data";
import { Cpu, Wifi, Cloud, LineChart, Bot, FileText } from "lucide-react";

// Map specific icons to the services based on their titles
const getIcon = (title: string) => {
  const t = title.toLowerCase();
  if (t.includes("hardware")) return <Cpu className="h-6 w-6" />;
  if (t.includes("network")) return <Wifi className="h-6 w-6" />;
  if (t.includes("cloud")) return <Cloud className="h-6 w-6" />;
  if (t.includes("data")) return <LineChart className="h-6 w-6" />;
  if (t.includes("ai") || t.includes("automation")) return <Bot className="h-6 w-6" />;
  return <FileText className="h-6 w-6" />;
};

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main className="relative min-h-screen pt-32 pb-20 overflow-hidden">
        
        {/* NEW: The HUD Background Layer */}
        <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
          <motion.div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
            style={{ backgroundImage: "url('/services-bg.jpg')" }}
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
              <span className="h-2 w-2 rounded-full bg-neon animate-pulse" /> Service Modules
            </div>
            <h1 className="font-display text-4xl font-black sm:text-5xl">
              What I <span className="gradient-text neon-text">Offer</span>
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-silver/70">
              Comprehensive IT solutions ranging from hardware diagnostics and network deployment to cloud infrastructure and AI workflow automation.
            </p>
          </SectionReveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <SectionReveal key={s.title} delay={i * 0.08}>
                <motion.div 
                  whileHover={{ scale: 1.03, y: -5 }}
                  transition={{ duration: 0.3 }}
                  className="group relative flex h-full flex-col overflow-hidden glass rounded-2xl p-6 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,229,255,0.15)] hover:border-neon/40"
                >
                  {/* Top Glow Line */}
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-neon to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Icon Container */}
                  <div className="mb-5 flex items-center justify-between">
                    <div className="p-3 rounded-xl bg-electric/10 text-neon ring-1 ring-neon/20 group-hover:bg-neon group-hover:text-ink transition-colors duration-300">
                      {getIcon(s.title)}
                    </div>
                    {/* Small tech accents */}
                    <div className="flex gap-1">
                      <span className="h-1 w-3 bg-neon/30 rounded-full group-hover:bg-neon transition-colors" />
                      <span className="h-1 w-1 bg-neon/30 rounded-full group-hover:bg-neon transition-colors delay-75" />
                    </div>
                  </div>

                  <h2 className="text-base font-bold text-silver group-hover:text-white transition-colors">
                    {s.title}
                  </h2>
                  
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-silver/65 group-hover:text-silver/85 transition-colors">
                    {s.desc}
                  </p>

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