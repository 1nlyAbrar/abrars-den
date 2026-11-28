"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Cpu, Network, Cloud, Code2, BrainCircuit } from "lucide-react";

export default function ProfileOrb() {
  return (
    <div className="relative mx-auto w-[300px] sm:w-[400px] md:w-[500px] aspect-[4/5] flex items-end justify-center mt-10 lg:mt-0">
      
      {/* THE GLOWING NEON RING (Behind the image) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] md:w-[450px] md:h-[450px]">
        
        {/* Outer Soft Glow */}
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(0,229,255,0.15),transparent_70%)] blur-2xl" />
        
        {/* The Main Neon Ring */}
        <motion.div 
          className="absolute inset-0 rounded-full border-2 border-neon shadow-[0_0_40px_rgba(0,229,255,0.4),inset_0_0_40px_rgba(0,229,255,0.2)]"
          animate={{ boxShadow: ["0 0 40px rgba(0,229,255,0.3), inset 0 0 40px rgba(0,229,255,0.1)", "0 0 60px rgba(0,229,255,0.6), inset 0 0 60px rgba(0,229,255,0.3)", "0 0 40px rgba(0,229,255,0.3), inset 0 0 40px rgba(0,229,255,0.1)"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Inner Thin Ring */}
        <div className="absolute inset-4 rounded-full border border-electric/40" />
        
        {/* Rotating Dashed Ring */}
        <motion.div 
          className="absolute -inset-6 rounded-full border border-neon/20 border-dashed"
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* THE TRANSPARENT IMAGE (In front of the ring) */}
      <div className="relative z-10 w-full h-full flex justify-center items-end">
        <motion.div 
          className="relative w-[110%] h-[110%] sm:w-[105%] sm:h-[105%]" // Slightly larger to overlap the ring nicely
          animate={{ y: [0, -10, 0] }} // Subtle floating animation
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src="/profile-transparent.png"
            alt="Abrar Faiyaz"
            fill
            priority
            className="object-contain object-bottom drop-shadow-[0_0_30px_rgba(0,0,0,0.8)]"
            sizes="(max-width:768px) 400px, 500px"
          />
        </motion.div>
      </div>

      {/* FLOATING TECH TAGS (Positioned around the image) */}
      
      {/* Top Left Tag */}
      <motion.div 
        className="absolute top-[20%] -left-4 sm:-left-10 flex items-center gap-2 rounded-lg glass-strong border border-neon/40 px-3 py-2 text-xs font-mono text-white shadow-[0_0_20px_rgba(0,229,255,0.2)] backdrop-blur-md z-20"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <Cpu className="h-4 w-4 text-neon" /> 
        <div>
          <p className="text-[9px] text-silver/60 uppercase tracking-wider">Expertise</p>
          <p className="font-bold text-neon">Hardware</p>
        </div>
      </motion.div>
      
      {/* Top Right Tag */}
      <motion.div 
        className="absolute top-[25%] -right-4 sm:-right-12 flex items-center gap-2 rounded-lg glass-strong border border-electric/40 px-3 py-2 text-xs font-mono text-white shadow-[0_0_20px_rgba(0,123,255,0.2)] backdrop-blur-md z-20"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <Network className="h-4 w-4 text-electric" /> 
        <div>
          <p className="text-[9px] text-silver/60 uppercase tracking-wider">Expertise</p>
          <p className="font-bold text-electric">Networking</p>
        </div>
      </motion.div>

      {/* Bottom Left Tag */}
      <motion.div 
        className="absolute bottom-[15%] -left-8 sm:-left-16 flex items-center gap-2 rounded-lg glass-strong border border-silver/40 px-3 py-2 text-xs font-mono text-white shadow-[0_0_20px_rgba(220,230,242,0.1)] backdrop-blur-md z-20"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      >
        <Cloud className="h-4 w-4 text-silver" /> 
        <div>
          <p className="text-[9px] text-silver/60 uppercase tracking-wider">Expertise</p>
          <p className="font-bold text-silver">Cloud</p>
        </div>
      </motion.div>

      {/* Bottom Right Tag */}
      <motion.div 
        className="absolute bottom-[20%] -right-6 sm:-right-14 flex items-center gap-2 rounded-lg glass-strong border border-neon/40 px-3 py-2 text-xs font-mono text-white shadow-[0_0_20px_rgba(0,229,255,0.2)] backdrop-blur-md z-20"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        <BrainCircuit className="h-4 w-4 text-neon" /> 
        <div>
          <p className="text-[9px] text-silver/60 uppercase tracking-wider">Expertise</p>
          <p className="font-bold text-neon">AI Solutions</p>
        </div>
      </motion.div>

    </div>
  );
}