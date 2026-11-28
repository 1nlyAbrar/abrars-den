"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SectionReveal from "@/components/SectionReveal";
import { ExternalLink, Github, Terminal, Network, BarChart3 } from "lucide-react";

const projects = [
  {
    title: "IT Hardware Diagnostics Tool",
    desc: "A custom script designed to diagnose hardware failures and monitor system health across multiple Windows machines.",
    stack: ["Windows", "Hardware", "PowerShell"],
    image: "/project1.jpg", 
    liveLink: "https://example.com", 
    githubLink: "https://github.com/1nlyAbrar", 
    icon: <Terminal className="h-5 w-5" />,
  },
  {
    title: "Network Infrastructure Setup",
    desc: "Configured a secure LAN/WLAN network with hardware firewalls, switch management, and cloud-based monitoring for a small office.",
    stack: ["Networking", "Cloud", "Security"],
    image: "/project2.jpg", 
    liveLink: "#", 
    githubLink: "#",
    icon: <Network className="h-5 w-5" />,
  },
  {
    title: "Data Analysis Dashboard",
    desc: "Created a dynamic Excel dashboard to visualize sales data, identify trends, and automate monthly reporting.",
    stack: ["Excel", "Data Analysis", "Reporting"],
    image: "/project3.jpg", 
    liveLink: "#",
    githubLink: "#",
    icon: <BarChart3 className="h-5 w-5" />,
  }
];

export default function ProjectsPage() {
  return (
    <>
      <Header />
      <main className="relative min-h-screen pt-32 pb-20 overflow-hidden">
        
        {/* NEW: The HUD Background Layer */}
        <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
          <motion.div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
            style={{ backgroundImage: "url('/projects-bg.jpg')" }}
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
              <span className="h-2 w-2 rounded-full bg-neon animate-pulse" /> Project Database
            </div>
            <h1 className="font-display text-4xl font-black sm:text-5xl">
              My <span className="gradient-text neon-text">Projects</span>
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-silver/70">
              A curated gallery of hands-on work in IT, networking, and data analysis.
            </p>
          </SectionReveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <SectionReveal key={p.title} delay={i * 0.1}>
                <motion.div 
                  whileHover={{ scale: 1.02, y: -5 }}
                  transition={{ duration: 0.3 }}
                  className="group relative flex h-full flex-col overflow-hidden glass rounded-2xl transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,229,255,0.15)] hover:border-neon/40"
                >
                  {/* Top Glow Line */}
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-neon to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20" />

                  {/* Image Container with HUD Overlay */}
                  <div className="relative aspect-video w-full overflow-hidden bg-midnight">
                    <div className="absolute inset-0 grid-overlay opacity-40 z-10 pointer-events-none" />
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* Dark gradient to ensure text below is readable */}
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent z-10" />
                    
                    {/* Project Category Icon floating on the image */}
                    <div className="absolute top-4 right-4 z-20 p-2 rounded-lg glass-strong text-neon group-hover:bg-neon group-hover:text-ink transition-colors duration-300">
                      {p.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-5 relative z-20">
                    <h2 className="text-base font-bold text-silver group-hover:text-white transition-colors">
                      {p.title}
                    </h2>
                    <p className="mt-2 flex-1 text-xs text-silver/65 leading-relaxed">
                      {p.desc}
                    </p>
                    
                    {/* Stack Tags */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.stack.map((s) => (
                        <span key={s} className="rounded-full bg-electric/5 px-2.5 py-1 text-[10px] text-silver/70 ring-1 ring-neon/20 transition-all duration-300 group-hover:bg-neon/10 group-hover:ring-neon/40 group-hover:text-neon">
                          {s}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="mt-5 flex items-center gap-4 border-t border-white/10 pt-4">
                      {p.githubLink !== "#" && (
                        <a href={p.githubLink} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-[11px] font-medium text-silver/60 hover:text-neon transition-colors">
                          <Github className="h-4 w-4" /> Code
                        </a>
                      )}
                      {p.liveLink !== "#" && (
                        <a href={p.liveLink} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-[11px] font-medium text-silver/60 hover:text-neon transition-colors">
                          <ExternalLink className="h-4 w-4" /> Live Demo
                        </a>
                      )}
                    </div>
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