"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ExternalLink, Code2, Rocket, 
  Terminal, ShieldCheck, Cpu, Zap, 
  Layers, Globe, Microscope, BrainCircuit 
} from "lucide-react";

const PROJECTS = {
  tier1: [
    {
      id: "tripne",
      title: "TripNE Ecosystem",
      status: "Live / In Progress",
      statusColor: "emerald",
      description: "Northeast India's premium travel marketplace. Features a beautiful interactive UI with comprehensive trip knowledge and intelligent itineraries for every destination. Includes a vendor-side registration engine for local drivers.",
      tech: ["Next.js", "AI Agents", "MongoDB", "Maps API"],
      images: [
        "/assets/projects/tripne/tripne_1.png",
        "/assets/projects/tripne/tripne_2.png",
        "/assets/projects/tripne/tripne_3.png",
        "/assets/projects/tripne/tripne_4.png",
      ],
      details: "Live for Traveler booking. Vendor system (Driver/Owner registration) in development."
    },
    {
      id: "krishi-setu",
      title: "Krishi Setu",
      status: "Live & Scaling",
      statusColor: "emerald",
      description: "An interlinked AI ecosystem for agriculture. Features a unified data-sharing architecture where multi-stage AI generations utilize real-time database context and Tavily API for hyper-accurate advisory.",
      tech: ["Flutter", "OpenAI", "Tavily API", "Supabase Edge Functions"],
      images: [
        "/assets/projects/krishisetu/krishi_1.png",
        "/assets/projects/krishisetu/krishi_2.png",
        "/assets/projects/krishisetu/krishi_3.png",
        "/assets/projects/krishisetu/krishi_4.png",
        "/assets/projects/krishisetu/krishi_5.png",
        "/assets/projects/krishisetu/krishi_6.png",
        "/assets/projects/krishisetu/krishi_7.png",
      ],
      details: "Multi-agent ecosystem sharing live database context for cross-functional advisory."
    }
  ],
  tier2: [
    {
      id: "iocl-gateway",
      title: "IOCL Smart Gateway",
      role: "Industrial Internship",
      status: "Completed",
      statusColor: "amber",
      description: "Secure, role-based entrance system. Automates training via videos followed by dynamically generated, shuffled quizzes (1000+ questions) adapted to user roles (Intern vs. Technician).",
      tech: ["MongoDB Atlas", "React", "JWT", "Bcrypt"],
      icon: ShieldCheck
    },
    {
      id: "ai-attendance",
      title: "AI Attendance System",
      role: "Mini Project",
      status: "Completed",
      statusColor: "gold",
      description: "Real-time facial recognition system using OpenCV to automate student attendance and generate daily CSV logs, significantly reducing administrative overhead.",
      tech: ["Python", "OpenCV", "NumPy"],
      icon: Cpu
    }
  ],
  tier3: [
    {
      title: "Twitter Viral Agent",
      description: "Cron-job agent crafting viral tweets via OpenClaw/Claude.",
      status: "Tool",
      tech: ["OpenClaw", "Claude"],
      icon: Zap
    },
    {
      title: "Swagger API Tester",
      description: "Recursive agent for full-cycle implementation testing.",
      status: "Utility",
      tech: ["JSON", "Automated Testing"],
      icon: Microscope
    },
    {
      title: "Daytona One-Liner",
      description: "One-liner script for Daytona & OpenClaw orchestration.",
      status: "Script",
      tech: ["Bash", "Daytona"],
      icon: Terminal
    },
    {
      title: "Motion AI Site",
      description: "Upcoming platform for coaching and mentoring services.",
      status: "In Progress",
      tech: ["Next.js", "Vercel"],
      icon: Globe
    }
  ]
};

const StatusBadge = ({ status, color }: { status: string, color: string }) => {
  const colors: Record<string, string> = {
    emerald: "text-emerald-400 border-emerald-400/30 bg-emerald-400/10 shadow-[0_0_10px_rgba(52,211,153,0.2)]",
    amber: "text-amber-400 border-amber-400/30 bg-amber-400/10 shadow-[0_0_10px_rgba(251,191,36,0.2)]",
    gold: "text-[#D4AF37] border-[#D4AF37]/30 bg-[#D4AF37]/10 shadow-[0_0_10px_rgba(212,175,55,0.2)]"
  };

  return (
    <span className={`inline-flex items-center gap-1.5 text-[9px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-full border ${colors[color] || colors.gold}`}>
      <span className="text-[7px]">●</span> {status}
    </span>
  );
};

const ImageCarousel = ({ images, type }: { images: string[], type: "single" | "split" }) => {
  const [indices, setIndices] = useState(type === "single" ? [0] : [0, 1]);

  useEffect(() => {
    const timer = setInterval(() => {
      if (type === "single") {
        let next = Math.floor(Math.random() * images.length);
        while (next === indices[0]) next = Math.floor(Math.random() * images.length);
        setIndices([next]);
      } else {
        // Guarantee both left and right change to something different
        let nextL = Math.floor(Math.random() * images.length);
        while (nextL === indices[0]) nextL = Math.floor(Math.random() * images.length);
        
        let nextR = Math.floor(Math.random() * images.length);
        while (nextR === indices[1] || nextR === nextL) nextR = Math.floor(Math.random() * images.length);
        
        setIndices([nextL, nextR]);
      }
    }, 12000);
    return () => clearInterval(timer);
  }, [images.length, type, indices]);

  return (
    <div className="absolute inset-0 z-0 flex">
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/20 z-10" />
      
      {type === "single" ? (
        <AnimatePresence mode="wait">
          <motion.img 
            key={indices[0]}
            src={images[indices[0]]} 
            alt="Project Screenshot"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 0.35, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:opacity-45"
          />
        </AnimatePresence>
      ) : (
        <div className="flex w-full h-full">
          <AnimatePresence mode="wait">
            <motion.img 
              key={`left-${indices[0]}`}
              src={images[indices[0]]} 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 0.3, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 2 }}
              className="w-1/2 h-full object-cover grayscale group-hover:grayscale-0 group-hover:opacity-40 border-r border-white/5"
            />
          </AnimatePresence>
          <AnimatePresence mode="wait">
            <motion.img 
              key={`right-${indices[1]}`}
              src={images[indices[1]]} 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 0.3, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 2 }}
              className="w-1/2 h-full object-cover grayscale group-hover:grayscale-0 group-hover:opacity-40"
            />
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative w-full px-4 md:px-10 py-32 flex flex-col items-center overflow-hidden">
      
      {/* ── Continuation of Smoke Fade ── */}
      <div 
        className="absolute inset-0 pointer-events-none -z-10" 
        style={{ 
          background: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(5,5,5,1) 100%)" 
        }} 
      />

      <div className="w-full max-w-6xl flex flex-col gap-20 relative z-10">
        
        {/* ── Header ── */}
        <div className="flex flex-col items-center text-center gap-3">
          <span className="text-[10px] font-mono tracking-[0.3em] text-red-500 animate-pulse uppercase">Project_Forge: Active</span>
          <h2 className="text-3xl md:text-5xl font-serif text-white/90">The Project Gallery</h2>
          <div className="w-20 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
          <p className="text-sm text-white/50 max-w-2xl leading-relaxed">
            From industrial systems at IOCL to AI-powered agricultural ecosystems and agentic micro-utilities.
          </p>
        </div>

        {/* ══ TIER I: THE FLAGSHIPS ══ */}
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-4">
            <h3 className="text-xs font-mono uppercase tracking-[0.35em] text-white/40">Tier_I: Flagship_Ecosystems</h3>
            <div className="flex-grow h-[1px] bg-white/5" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROJECTS.tier1.map((proj, i) => (
              <motion.div
                key={proj.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="group relative h-[520px] rounded-2xl overflow-hidden glass-card border-gradient transition-all duration-700"
              >
                <ImageCarousel 
                  images={proj.images} 
                  type={proj.id === "krishi-setu" ? "split" : "single"} 
                />

                <div className="relative z-20 p-8 h-full flex flex-col justify-end gap-5">
                  <div className="flex justify-between items-start">
                    <StatusBadge status={proj.status} color={proj.statusColor} />
                    <div className="flex gap-3">
                      <div className="p-2 rounded-full bg-white/5 border border-white/10 text-white/40 hover:text-[#D4AF37] transition-colors cursor-pointer">
                        <ExternalLink size={16} />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <h4 className="text-2xl md:text-3xl font-serif text-white/90 group-hover:text-[#D4AF37] transition-colors">
                      {proj.title}
                    </h4>
                    <p className="text-sm text-white/60 leading-relaxed max-w-md">
                      {proj.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {proj.tech.map(t => (
                      <span key={t} className="text-[10px] font-mono text-white/40 border border-white/20 px-2 py-0.5 rounded bg-black/60">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <p className="text-[10px] font-mono text-[#D4AF37]/80 flex items-center gap-2">
                      <Rocket size={10} />
                      {proj.details}
                    </p>
                  </div>
                </div>

                {/* Ignite Border Effect */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#D4AF37]/30 transition-all duration-500 rounded-2xl pointer-events-none" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* ══ TIER II: INDUSTRIAL SYSTEMS ══ */}
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-4">
            <h3 className="text-xs font-mono uppercase tracking-[0.35em] text-white/40">Tier_II: Industrial_Consoles</h3>
            <div className="flex-grow h-[1px] bg-white/5" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROJECTS.tier2.map((proj, i) => {
              const Icon = proj.icon;
              return (
                <motion.div
                  key={proj.id}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="glass-card rounded-xl border-gradient p-8 flex flex-col gap-5 group relative overflow-hidden"
                >
                  <div className="flex items-start justify-between relative z-10">
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-lg bg-[#D4AF37]/5 border border-[#D4AF37]/20 text-[#D4AF37] group-hover:bg-[#D4AF37]/10 transition-all">
                        <Icon size={24} />
                      </div>
                      <div>
                        <h4 className="text-xl font-serif text-white/90 group-hover:text-[#D4AF37] transition-colors">{proj.title}</h4>
                        <p className="text-[10px] font-mono text-white/30 uppercase tracking-widest">{proj.role}</p>
                      </div>
                    </div>
                    <StatusBadge status={proj.status} color={proj.statusColor} />
                  </div>

                  <p className="text-sm text-white/50 leading-relaxed relative z-10">
                    {proj.description}
                  </p>

                  <div className="flex flex-wrap gap-2 relative z-10">
                    {proj.tech.map(t => (
                      <span key={t} className="text-[10px] font-mono text-white/40 border border-white/10 px-2 py-0.5 rounded bg-black/40">
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Console Style Details */}
                  <div className="mt-2 bg-black/40 p-3 rounded border border-white/5 font-mono text-[9px] text-white/30 relative z-10">
                    <span className="text-red-900 mr-2">SYS_MSG:</span> Shuffling logic enabled. 1000+ dynamic questions generated per cycle. 
                  </div>

                  {/* Ignite Border */}
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-red-900/30 transition-all duration-500 rounded-xl pointer-events-none" />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ══ TIER III: AGENTIC FORGE ══ */}
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-4">
            <h3 className="text-xs font-mono uppercase tracking-[0.35em] text-white/40">Tier_III: Agentic_Utilities</h3>
            <div className="flex-grow h-[1px] bg-white/5" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {PROJECTS.tier3.map((proj, i) => {
              const Icon = proj.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card rounded-xl border-gradient p-5 flex flex-col gap-4 group hover:bg-white/[0.02] transition-all"
                >
                  <div className="flex justify-between items-start">
                    <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-white/40 group-hover:text-red-500 transition-colors">
                      <Icon size={18} />
                    </div>
                    <span className="text-[8px] font-mono text-white/20 uppercase tracking-tighter border border-white/5 px-1.5 py-0.5 rounded">
                      {proj.status}
                    </span>
                  </div>
                  <div>
                    <h5 className="text-sm font-serif text-white/80 group-hover:text-white transition-colors">{proj.title}</h5>
                    <p className="text-[11px] text-white/40 mt-1 leading-snug">
                      {proj.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-auto">
                    {proj.tech.map(t => (
                      <span key={t} className="text-[8px] font-mono text-white/20 border border-white/5 px-1.5 py-0.2 rounded">
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>

      <style jsx>{`
        .glass-card {
          background: rgba(8,8,8,0.55);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
        }
        .border-gradient {
          border: 1px solid transparent;
          background:
            linear-gradient(rgba(8,8,8,0.70), rgba(8,8,8,0.70)) padding-box,
            linear-gradient(135deg, #D4AF37 0%, rgba(139,0,0,0.55) 55%, transparent 100%) border-box;
        }
        .text-gradient-gold {
          background: linear-gradient(135deg, #D4AF37 0%, #FFFFFF 50%, #8B0000 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      `}</style>
    </section>
  );
}
