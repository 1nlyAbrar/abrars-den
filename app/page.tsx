"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Banner from "@/components/Banner";
import Footer from "@/components/Footer";
import CommandPalette from "@/components/CommandPalette";
import SectionReveal from "@/components/SectionReveal";
import { services, skillGroups } from "@/lib/data";
import Link from "next/link";
import { ArrowRight, Network, Cpu, Cloud, Brain } from "lucide-react";

export default function HomePage() {
  const [cmd, setCmd] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmd((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <Header onOpenCommand={() => setCmd(true)} />
      <main className="relative">
        <Hero />

        {/* NEW: The Bottom Data Bar (Inspired by the reference image) */}
        <div className="mx-auto max-w-6xl px-4 -mt-10 relative z-20">
          <div className="glass-strong rounded-2xl border border-white/10 p-4 flex flex-wrap items-center justify-between gap-6 shadow-[0_0_40px_rgba(0,229,255,0.1)]">
            
            {/* Stats */}
            <div className="flex flex-1 justify-around items-center divide-x divide-white/10 min-w-[300px]">
              <div className="px-4 text-center">
                <p className="font-display text-xl font-bold text-white">5+</p>
                <p className="text-[10px] uppercase tracking-widest text-silver/50">Projects</p>
              </div>
              <div className="px-4 text-center">
                <p className="font-display text-xl font-bold text-white">3</p>
                <p className="text-[10px] uppercase tracking-widest text-silver/50">Certifications</p>
              </div>
              <div className="px-4 text-center">
                <p className="font-display text-xl font-bold text-white">2</p>
                <p className="text-[10px] uppercase tracking-widest text-silver/50">Years Exp</p>
              </div>
            </div>

            {/* Action Button */}
            <div className="hidden md:flex items-center gap-4 pl-4 border-l border-white/10">
              <Link href="/about" className="flex items-center gap-3 group">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-neon/10 text-neon group-hover:bg-neon group-hover:text-ink transition-colors">
                  <ArrowRight className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-silver/50">Discover</p>
                  <p className="text-xs font-bold text-white group-hover:text-neon transition-colors">About My Journey</p>
                </div>
              </Link>
            </div>
          </div>
        </div>

        <SectionReveal>
          <section className="mx-auto mt-24 max-w-6xl px-4 relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-neon mb-3">
              <span className="h-2 w-2 rounded-full bg-neon animate-pulse" /> Technical Expertise
            </div>
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              Practical <span className="gradient-text">Capabilities</span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-silver/70">
              Demonstrated skills and hands-on experience across key IT domains.
            </p>
            
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { title: "Networking", desc: "Network configuration and troubleshooting", icon: <Network className="h-5 w-5" /> },
                { title: "Hardware", desc: "Computer systems and IT support", icon: <Cpu className="h-5 w-5" /> },
                { title: "Cloud Computing", desc: "Cloud technologies and infrastructure", icon: <Cloud className="h-5 w-5" /> },
                { title: "Artificial Intelligence", desc: "AI tools and practical applications", icon: <Brain className="h-5 w-5" /> },
              ].map((item, i) => (
                <div key={i} className="glass rounded-2xl p-5 border-l-2 border-l-neon hover:bg-white/5 transition-colors group">
                  <div className="text-neon mb-3 p-2 bg-neon/10 rounded-lg w-fit group-hover:bg-neon group-hover:text-ink transition-colors">
                    {item.icon}
                  </div>
                  <h3 className="text-sm font-bold text-silver group-hover:text-white transition-colors">{item.title}</h3>
                  <p className="mt-1 text-xs text-silver/60">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </SectionReveal>

        <SectionReveal>
          <Banner />
        </SectionReveal>

        <SectionReveal>
          <section className="mx-auto mt-24 max-w-6xl px-4 relative z-10">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              What I <span className="gradient-text">Do</span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-silver/70">
              A focused set of capabilities spanning hardware, networks, cloud, and emerging AI tools.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <div key={s.title} className="group glass rounded-2xl p-5 transition hover:neon-border">
                  <h3 className="text-sm font-semibold text-silver group-hover:text-neon">{s.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-silver/65">{s.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <Link href="/services" className="inline-flex items-center gap-2 text-sm text-neon hover:underline">
                View all services <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>
        </SectionReveal>

        <SectionReveal>
          <section className="mx-auto mt-24 max-w-6xl px-4 relative z-10">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              Skill <span className="gradient-text">Snapshot</span>
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {skillGroups.map((g) => (
                <div key={g.title} className="glass rounded-2xl p-5">
                  <h3 className="text-sm font-semibold text-neon">{g.title}</h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {g.items.map((i) => (
                      <span key={i} className="rounded-full bg-electric/10 px-2.5 py-1 text-[11px] text-silver/80 ring-1 ring-neon/20">
                        {i}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <Link href="/skills" className="inline-flex items-center gap-2 text-sm text-neon hover:underline">
                Explore skills <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>
        </SectionReveal>
      </main>
      <Footer />
      <CommandPalette open={cmd} onClose={() => setCmd(false)} />
    </>
  );
}