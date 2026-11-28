"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SectionReveal from "@/components/SectionReveal";
import { profile } from "@/lib/data";

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 pt-32 pb-20 overflow-hidden">
        
        {/* TOP SECTION: Image and Intro */}
        <div className="grid items-center gap-12 lg:grid-cols-2">
          
          {/* LEFT: The Animated Photo Frame */}
          <SectionReveal>
            <div className="relative mx-auto w-full max-w-md lg:max-w-full group perspective-1000">
              {/* Outer Glow */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-electric to-neon opacity-20 blur-2xl group-hover:opacity-40 transition duration-700" />
              
              {/* Image Container */}
              <motion.div 
                whileHover={{ scale: 1.02, rotateY: 5, rotateX: -5 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-neon/30 glass shadow-[0_0_40px_rgba(0,229,255,0.15)]"
              >
                <Image
                  src="/about-profile.png" // MAKE SURE THIS MATCHES YOUR FILE NAME IN PUBLIC FOLDER
                  alt="Abrar Faiyaz"
                  fill
                  priority
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Sci-Fi Overlays */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-80" />
                
                {/* Corner Brackets */}
                <div className="absolute top-4 left-4 h-6 w-6 border-t-2 border-l-2 border-neon" />
                <div className="absolute top-4 right-4 h-6 w-6 border-t-2 border-r-2 border-neon" />
                <div className="absolute bottom-4 left-4 h-6 w-6 border-b-2 border-l-2 border-neon" />
                <div className="absolute bottom-4 right-4 h-6 w-6 border-b-2 border-r-2 border-neon" />

                {/* HUD Tech Text */}
                <div className="absolute bottom-6 left-6 font-mono text-[10px] tracking-widest text-neon/80">
                  [ SUBJECT: A. FAIYAZ ]
                </div>
                <div className="absolute bottom-6 right-6 font-mono text-[10px] tracking-widest text-electric/80 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-neon animate-ping" /> ONLINE
                </div>
              </motion.div>
            </div>
          </SectionReveal>

          {/* RIGHT: The Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-neon mb-4">
              <span className="h-2 w-2 rounded-full bg-neon animate-pulse" /> System Profile
            </div>
            <h1 className="font-display text-4xl font-black sm:text-5xl">
              About <span className="gradient-text neon-text">Me</span>
            </h1>
            
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-silver/80">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                {profile.summary}
              </motion.p>
              
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="text-silver/70"
              >
                My technical interests include computer hardware, network infrastructure, cloud
                computing, IT support, and software development. I am committed to strengthening
                my technical knowledge through continuous learning, hands-on practice, and practical
                projects.
              </motion.p>
            </div>

            {/* Education moved here to balance the layout */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-8"
            >
              <h2 className="font-display text-lg font-bold text-neon mb-4 flex items-center gap-2">
                <span className="h-[1px] w-8 bg-neon/50"></span> Education
              </h2>
              <div className="space-y-3">
                <div className="glass rounded-xl p-4 border-l-2 border-l-neon">
                  <p className="text-sm font-semibold text-silver">Manarat Dhaka International College</p>
                  <p className="text-xs text-silver/60 mt-1">Physical Sciences - 2023 - CGPA 3.50</p>
                </div>
                <div className="glass rounded-xl p-4 border-l-2 border-l-electric">
                  <p className="text-sm font-semibold text-silver">Manarat Dhaka International School and College</p>
                  <p className="text-xs text-silver/60 mt-1">2008 - 2022</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* BOTTOM SECTION: Areas of Interest */}
        <SectionReveal delay={0.3}>
          <div className="mt-20">
            <h2 className="font-display text-2xl font-bold text-neon">Areas of Interest</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {profile.interests.map((interest, i) => (
                <motion.div 
                  key={interest}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="group relative overflow-hidden glass rounded-xl px-5 py-4 transition-all hover:bg-white/5 hover:border-neon/40"
                >
                  <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-electric to-neon opacity-0 group-hover:opacity-100 transition-opacity" />
                  <p className="text-sm text-silver/85 group-hover:text-white transition-colors">{interest}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </SectionReveal>

      </main>
      <Footer />
    </>
  );
}