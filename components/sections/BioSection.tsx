"use client";

import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { GraduationCap, Briefcase, Users, MapPin, Mail, Play, Pause, ShieldCheck } from "lucide-react";

export default function BioSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!audioRef.current) return;
    isPlaying
      ? audioRef.current.play().catch(() => setIsPlaying(false))
      : audioRef.current.pause();
  }, [isPlaying]);

  return (
    <section
      id="bio"
      className="relative w-full px-4 md:px-10 pt-32 pb-20 flex flex-col items-center overflow-hidden"
    >
      <audio 
        ref={audioRef} 
        src="/assets/resonance.m4a" 
        loop 
        onPlay={(e) => {
          if (e.currentTarget.currentTime === 0) {
            e.currentTarget.currentTime = 21;
          }
        }}
      />

      {/* ── Cinematic Smoke Fade Overlay ── */}
      <div 
        className="absolute inset-0 pointer-events-none -z-10" 
        style={{ 
          background: "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.4) 30%, rgba(0,0,0,0.8) 80%, rgba(0,0,0,0.95) 100%)" 
        }} 
      />

      <div className="w-full max-w-6xl flex flex-col gap-4 relative z-10">

        {/* ── Header ── */}
        <div className="flex flex-col gap-1 mb-2">
          <span className="text-[10px] font-mono tracking-[0.25em] text-red-500 animate-pulse uppercase">System_Status: Active</span>
          <h2 className="text-lg font-mono tracking-[0.35em] text-[#D4AF37]/80 uppercase">Identity_Coordinates</h2>
        </div>

        {/* ══ ROW 1: Portrait + Bio (col-8) | Leadership (col-4) ══ */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">

          {/* Main identity card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-8 glass-card rounded-xl border-gradient p-6 flex flex-col md:flex-row gap-6 items-start relative overflow-hidden"
          >
            {/* Portrait */}
            <div className="relative w-40 h-40 md:w-52 md:h-52 flex-shrink-0 group cursor-pointer">
              <div className="absolute -inset-2 border border-[#D4AF37]/20 rounded-xl group-hover:border-[#D4AF37]/40 transition-colors duration-700" />
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#D4AF37] z-20" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-red-700 z-20" />
              <Image
                src="/assets/tapan_portrait.png"
                alt="Tapan Talukdar"
                fill
                className="object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-110 transition-all duration-[1200ms] ease-in-out rounded-lg shadow-2xl"
              />
            </div>

            {/* Bio text */}
            <div className="flex flex-col gap-3 flex-grow">
              <div>
                <h3 className="text-xl font-serif text-white/95 font-bold">Tapan Talukdar</h3>
                <p className="text-sm font-mono text-[#D4AF37] tracking-widest mt-0.5">
                  Learning AI & Autonomous Systems · GCU, 8th Sem
                </p>
              </div>
              <p className="text-sm text-white/65 leading-relaxed">
                Final Year B.Tech CSE student at GCU with a{" "}
                <span className="text-[#D4AF37] font-semibold">8.73 CGPA</span>. Started with DSA in C/C++,
                evolved through full-stack web development, and now exploring autonomous AI systems with
                LangChain &amp; LangGraph. Currently an{" "}
                <span className="text-white/85 font-medium">AI/ML Learner & Trainee at RapidInnovation</span>.
              </p>

              {/* Mini stat row */}
              <div className="flex gap-8 mt-auto pt-3 border-t border-white/8">
                <div>
                  <p className="text-[9px] font-mono uppercase tracking-widest text-white/35">CGPA</p>
                  <p className="text-xl font-mono text-[#D4AF37] font-bold">8.73</p>
                </div>
                <div>
                  <p className="text-[9px] font-mono uppercase tracking-widest text-white/35">Semester</p>
                  <p className="text-xl font-mono text-white/80">8th</p>
                </div>
                <div>
                  <p className="text-[9px] font-mono uppercase tracking-widest text-white/35">Status</p>
                  <p className="text-sm font-mono text-green-400 mt-1 flex items-center gap-1.5">
                    <span className="text-[10px]">●</span> Active
                  </p>
                </div>
              </div>
            </div>

            <ShieldCheck size={14} className="absolute bottom-4 right-4 text-blue-600/40" />
          </motion.div>

          {/* GCU Leadership card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-4 glass-card rounded-xl border-gradient p-6 flex flex-col gap-4 relative overflow-hidden group"
          >
            <div className="absolute top-2 right-2 opacity-[0.06] group-hover:opacity-[0.12] transition-opacity">
              <GraduationCap size={90} />
            </div>
            <div className="flex items-center gap-2 relative z-10">
              <GraduationCap size={16} className="text-[#D4AF37]" />
              <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/70">The GCU Leadership</p>
            </div>
            <div className="space-y-3 relative z-10 flex-grow">
              <div className="px-3 py-2 bg-black/40 border border-white/8 rounded-lg">
                <p className="text-xs text-white/85 font-medium">Academic Secretary</p>
              </div>
              <div className="px-3 py-2 bg-black/40 border border-white/8 rounded-lg">
                <p className="text-xs text-white/85 font-medium">Secretary, Training &amp; Placement Cell</p>
              </div>
              <p className="text-[10px] text-white/45 leading-relaxed italic">
                Bridging student excellence with industrial opportunity at Girijananda Chowdhury University.
              </p>
            </div>
            <span className="text-[9px] font-mono uppercase tracking-widest text-red-400 border border-red-400/30 px-2 py-0.5 rounded bg-red-400/8 self-start">
              GCU / GIMT
            </span>
          </motion.div>
        </div>

        {/* ══ ROW 2: Motion AI | Location | Resonance Player ══ */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">

          {/* Motion AI Tutor */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-4 glass-card rounded-xl border-gradient p-5 flex items-center gap-4 group hover:bg-white/5 transition-colors"
          >
            <div className="p-3 rounded-lg bg-white/5 border border-white/10 text-[#D4AF37] group-hover:scale-110 transition-transform flex-shrink-0">
              <Users size={20} />
            </div>
            <div>
              <p className="text-[9px] uppercase tracking-widest text-white/40">Instruction & Community</p>
              <p className="text-sm text-white/90 font-medium">Motion AI Tutor</p>
              <p className="text-[10px] text-white/45 mt-0.5">Antigravity · Vercel · Stitch</p>
            </div>
          </motion.div>

          {/* Location + CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:col-span-5 glass-card rounded-xl border-gradient p-5 flex flex-col gap-3"
          >
            <div className="flex items-center gap-2">
              <MapPin size={14} className="text-red-500" />
              <p className="text-xs font-mono text-white/70 uppercase tracking-widest">Guwahati, Assam</p>
            </div>
            <div className="flex flex-col gap-2">
              <a
                href="mailto:tapan.talukdar.cse@gmail.com"
                className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[#D4AF37]/35 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all hover:shadow-[0_0_12px_rgba(212,175,55,0.3)] group"
              >
                <Mail size={13} className="text-[#D4AF37]" />
                <span className="text-xs text-white/80">tapan.talukdar.cse@gmail.com</span>
              </a>
              <a
                href="https://linkedin.com/in/tapan-talukdar004/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[#D4AF37]/35 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all hover:shadow-[0_0_12px_rgba(212,175,55,0.3)] group"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#D4AF37]">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" />
                </svg>
                <span className="text-xs text-white/80">/in/tapan-talukdar004/</span>
              </a>
            </div>
          </motion.div>

          {/* Resonance Player */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-3 glass-card rounded-xl border-gradient p-5 flex items-center justify-between cursor-pointer group overflow-hidden"
            onClick={() => setIsPlaying(!isPlaying)}
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-full border border-[#D4AF37]/30 text-[#D4AF37] bg-[#D4AF37]/5 group-hover:bg-[#D4AF37]/15 transition-all">
                {isPlaying ? <Pause size={14} /> : <Play size={14} fill="currentColor" />}
              </div>
              <div>
                <p className="text-[9px] uppercase tracking-widest text-white/40">Resonance</p>
                <p className="text-xs text-white/75 font-mono">{isPlaying ? "Playing..." : "Play Magic"}</p>
              </div>
            </div>
            <div className="flex items-end gap-[2px] h-6">
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-[3px] bg-gradient-to-t from-red-600 to-[#D4AF37] rounded-full"
                  animate={isPlaying ? { height: [3, 16 + i * 2, 3] } : { height: 3 }}
                  transition={{ duration: 0.6 + i * 0.08, repeat: Infinity, repeatType: "reverse" }}
                />
              ))}
            </div>
          </motion.div>
        </div>

      </div>

      <style jsx>{`
        .glass-card {
          background: rgba(8,8,8,0.50);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
        }
        .border-gradient {
          border: 1px solid transparent;
          background:
            linear-gradient(rgba(8,8,8,0.65), rgba(8,8,8,0.65)) padding-box,
            linear-gradient(135deg, #D4AF37 0%, rgba(139,0,0,0.55) 55%, transparent 100%) border-box;
        }
      `}</style>
    </section>
  );
}
