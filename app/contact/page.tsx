"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SectionReveal from "@/components/SectionReveal";
import { profile } from "@/lib/data";
import { Mail, Github, Linkedin, Send, RadioReceiver } from "lucide-react";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sent" | "error" | "sending">("idle");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    
    if (!name || !email || !message) { 
      setStatus("error"); 
      return; 
    }
    
    setStatus("sending");
    
    setTimeout(() => {
      window.location.href = `mailto:${profile.email}?subject=Portfolio Contact from ${encodeURIComponent(name)}&body=${encodeURIComponent(message + "\n\nFrom: " + email)}`;
      setStatus("sent");
    }, 1200);
  };

  return (
    <>
      <Header />
      <main className="relative min-h-screen pt-32 pb-20 overflow-hidden">
        
        {/* BACKGROUND LAYER - Brighter and Animated */}
        <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
          <motion.div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
            style={{ backgroundImage: "url('/contact-bg.jpg')" }}
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Lighter gradient so the image shows through */}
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
              <span className="h-2 w-2 rounded-full bg-neon animate-pulse" /> Comm Link Established
            </div>
            <h1 className="font-display text-4xl font-black sm:text-5xl">
              Let&apos;s <span className="gradient-text neon-text">Connect</span>
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-silver/70">
              Open to IT opportunities, collaborations, and conversations. Initiate contact through the secure terminal below or via direct channels.
            </p>
          </SectionReveal>

          {/* FIXED LAYOUT GRID */}
          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            
            {/* LEFT: Direct Links */}
            <div className="lg:col-span-5 space-y-4">
              <SectionReveal delay={0.1}>
                <motion.a 
                  href={`mailto:${profile.email}`} 
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="group relative flex items-center gap-4 glass rounded-2xl p-5 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,229,255,0.15)] hover:border-neon/40"
                >
                  <div className="p-3 rounded-xl bg-electric/10 text-neon group-hover:bg-neon group-hover:text-ink transition-colors">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] uppercase tracking-widest text-silver/50 font-bold mb-1">Direct Comm</p>
                    <span className="text-sm font-medium text-silver group-hover:text-white transition-colors truncate block">{profile.email}</span>
                  </div>
                </motion.a>
              </SectionReveal>

              <SectionReveal delay={0.15}>
                <motion.a 
                  href={profile.linkedin} 
                  target="_blank" 
                  rel="noreferrer" 
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="group relative flex items-center gap-4 glass rounded-2xl p-5 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,229,255,0.15)] hover:border-neon/40"
                >
                  <div className="p-3 rounded-xl bg-electric/10 text-neon group-hover:bg-neon group-hover:text-ink transition-colors">
                    <Linkedin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-silver/50 font-bold mb-1">Network Node</p>
                    <span className="text-sm font-medium text-silver group-hover:text-white transition-colors">LinkedIn Profile</span>
                  </div>
                </motion.a>
              </SectionReveal>

              <SectionReveal delay={0.2}>
                <motion.a 
                  href={profile.github} 
                  target="_blank" 
                  rel="noreferrer" 
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="group relative flex items-center gap-4 glass rounded-2xl p-5 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,229,255,0.15)] hover:border-neon/40"
                >
                  <div className="p-3 rounded-xl bg-electric/10 text-neon group-hover:bg-neon group-hover:text-ink transition-colors">
                    <Github className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-silver/50 font-bold mb-1">Source Code</p>
                    <span className="text-sm font-medium text-silver group-hover:text-white transition-colors">GitHub Repository</span>
                  </div>
                </motion.a>
              </SectionReveal>
            </div>

            {/* RIGHT: The Terminal Form */}
            <div className="lg:col-span-7">
              <SectionReveal delay={0.25}>
                <form onSubmit={onSubmit} className="glass-strong relative overflow-hidden rounded-2xl p-6 sm:p-8">
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-electric to-neon" />
                  
                  <div className="flex items-center gap-2 mb-6">
                    <RadioReceiver className="h-4 w-4 text-neon animate-pulse" />
                    <span className="font-mono text-xs text-neon tracking-widest">SECURE TRANSMISSION TERMINAL</span>
                  </div>

                  <div className="space-y-5">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase tracking-wider text-silver/60 ml-1">Sender Name</label>
                        <input 
                          name="name" 
                          placeholder="Identify yourself" 
                          className="w-full rounded-lg bg-ink/60 px-4 py-3 text-sm text-silver outline-none ring-1 ring-neon/20 focus:ring-neon/60 focus:bg-ink/80 transition-all placeholder:text-silver/30" 
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase tracking-wider text-silver/60 ml-1">Return Frequency</label>
                        <input 
                          name="email" 
                          type="email" 
                          placeholder="your@email.com" 
                          className="w-full rounded-lg bg-ink/60 px-4 py-3 text-sm text-silver outline-none ring-1 ring-neon/20 focus:ring-neon/60 focus:bg-ink/80 transition-all placeholder:text-silver/30" 
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider text-silver/60 ml-1">Data Payload (Message)</label>
                      <textarea 
                        name="message" 
                        rows={5} 
                        placeholder="Enter your message here..." 
                        className="w-full rounded-lg bg-ink/60 px-4 py-3 text-sm text-silver outline-none ring-1 ring-neon/20 focus:ring-neon/60 focus:bg-ink/80 transition-all placeholder:text-silver/30 resize-none" 
                      />
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    disabled={status === "sending" || status === "sent"}
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-electric to-neon px-5 py-3.5 text-sm font-bold text-ink transition hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(0,229,255,0.3)] hover:shadow-[0_0_30px_rgba(0,229,255,0.5)]"
                  >
                    {status === "sending" ? (
                      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
                        <RadioReceiver className="h-4 w-4" />
                      </motion.div>
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                    {status === "sending" ? "TRANSMITTING..." : "INITIATE TRANSMISSION"}
                  </button>

                  <div className="mt-4 text-center h-4">
                    {status === "sent" && (
                      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs font-mono text-neon">
                        [ TRANSMISSION SUCCESSFUL - OPENING MAIL CLIENT ]
                      </motion.p>
                    )}
                    {status === "error" && (
                      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs font-mono text-red-400">
                        [ ERROR: ALL FIELDS REQUIRED FOR TRANSMISSION ]
                      </motion.p>
                    )}
                  </div>
                </form>
              </SectionReveal>
            </div>

          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}