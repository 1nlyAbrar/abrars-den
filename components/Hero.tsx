"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import ProfileOrb from "./ProfileOrb";
import { profile } from "@/lib/data";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center px-4 pt-28 pb-20 overflow-hidden">
      
      {/* NEW: Cinematic Background Spotlight */}
      <div className="absolute inset-0 -z-20 bg-ink overflow-hidden">
        {/* Left side glow (behind text) */}
        <div className="absolute top-0 left-0 w-[80%] h-[100%] bg-[radial-gradient(ellipse_at_top_left,rgba(0,123,255,0.15)_0%,transparent_60%)]" />
        
        {/* Right side massive spotlight (behind portrait) */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[1000px] h-[1000px] bg-[radial-gradient(circle_at_center,rgba(0,229,255,0.15)_0%,rgba(0,123,255,0.05)_40%,transparent_70%)] blur-3xl" />
        
        {/* Subtle center glow to highlight the "SOLUTIONS" text */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,rgba(0,229,255,0.05)_0%,transparent_70%)]" />

        {/* Tech Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      {/* Massive Background Text */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full pointer-events-none -z-10 overflow-hidden">
        <motion.h1 
          className="text-[25vw] leading-none font-black font-display text-white/[0.03] whitespace-nowrap select-none tracking-tighter ml-[-5%]"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          ABRAR
        </motion.h1>
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-2 relative z-10">
        
        {/* LEFT COLUMN: Text & CTAs */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="max-w-xl"
        >
          {/* Status Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-neon/30 bg-ink/50 px-3 py-1 text-[11px] font-mono tracking-widest text-neon uppercase backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-neon"></span>
            </span>
            Available for Opportunities
          </div>

          {/* Main Headline */}
          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight">
            <span className="text-white">BUILDING </span>
            <span className="text-neon drop-shadow-[0_0_15px_rgba(0,229,255,0.5)]">SOLUTIONS</span>
            <span className="text-white"> THAT CREATE REAL IMPACT.</span>
          </h2>
          
          <p className="mt-6 max-w-md text-sm sm:text-base leading-relaxed text-silver/80">
            I am an aspiring IT professional with a background in Hardware, Networking, and Cloud Computing. I explore innovative solutions using Artificial Intelligence and modern IT tools.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <Link 
              href="/projects" 
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg bg-neon px-6 py-3 text-sm font-bold text-ink transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(0,229,255,0.4)]"
            >
              <span className="absolute inset-0 bg-white/20 translate-y-full transition-transform duration-300 group-hover:translate-y-0" />
              <span className="relative flex items-center gap-2">
                View My Work <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
            
            <a 
              href="/resume.pdf" 
              download 
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-ink/50 px-6 py-3 text-sm font-bold text-silver backdrop-blur-sm transition-all hover:border-neon/50 hover:text-neon hover:bg-neon/5"
            >
              <Download className="h-4 w-4" /> Download CV
            </a>
          </div>

          {/* Social Icons */}
          <div className="mt-10 flex items-center gap-6">
            <span className="text-[10px] font-mono text-silver/40 uppercase tracking-widest">Connect</span>
            <div className="h-[1px] w-8 bg-white/10" />
            <div className="flex gap-3">
              <a href={profile.github} target="_blank" rel="noreferrer" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-silver hover:bg-neon/10 hover:text-neon transition-all">
                <Github className="h-4 w-4" />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-silver hover:bg-neon/10 hover:text-neon transition-all">
                <Linkedin className="h-4 w-4" />
              </a>
              <Link href="/contact" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-silver hover:bg-neon/10 hover:text-neon transition-all">
                <Mail className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: The Transparent Image & Ring */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="relative flex justify-center lg:justify-end"
        >
          <ProfileOrb />
        </motion.div>
      </div>
    </section>
  );
}