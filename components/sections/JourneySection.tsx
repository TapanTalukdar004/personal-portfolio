"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const MILESTONES = [
  {
    year: "2020",
    title: "Class 10 — AISSE",
    desc: "Graduated with 89.4% marks from CBSE, Kendriya Vidyalaya Digaru. Laid the foundation for analytical and scientific thinking.",
    icon: "🎓",
  },
  {
    year: "2022",
    title: "Class 12 — AISSCE",
    desc: "Achieved 86.6% in Science stream (CBSE) at KV Digaru. Developed a deep interest in computational logic and physics.",
    icon: "⚡",
  },
  {
    year: "Aug 2022",
    title: "Enrolled in B.Tech CSE",
    desc: "Began Bachelor of Technology in Computer Science & Engineering at GIMT (Girijananda Chowdhury University).",
    icon: "🏛️",
  },
  {
    year: "Mar 2023",
    title: "Automated Attendance System — Minor Project",
    desc: "Developed a smart Student Attendance System using OpenCV, marking the first major step into Computer Vision.",
    icon: "👁️",
  },
  {
    year: "Jun 2024",
    title: "NIELIT ML Internship",
    desc: "Deep dive into ML algorithms at NIELIT. Built Iris classification and predictive models, mastering core Scikit-learn workflows.",
    icon: "📊",
  },
  {
    year: "Feb 2025",
    title: "TripNE — Major Project 1",
    desc: "Conceptualized and launched TripNE. Orchestrated the first full-scale version of the Northeast travel ecosystem.",
    icon: "🏔️",
  },
  {
    year: "Jun 2025",
    title: "IOCL Industrial Internship",
    desc: "Built a Smart Gate Entry System for Indian Oil Corporation Ltd. Gained exposure to industrial-scale security and tech infrastructure.",
    icon: "🏗️",
  },
  {
    year: "Jul 2025",
    title: "Krishi Setu — Major Project 2",
    desc: "Began the one-year development cycle of Krishi Setu, an interlinked AI ecosystem for agricultural intelligence.",
    icon: "🌾",
  },
  {
    year: "Aug 2025",
    title: "Institutional Leadership",
    desc: "Appointed as Academic Secretary and Training & Placement (T&P) Cell Secretary, managing student career placements.",
    icon: "🤝",
  },
  {
    year: "2026",
    title: "RapidInnovation & Motion AI",
    desc: "Currently an AI/ML Trainee at RapidInnovation and Technical Tutor at Motion AI & Tech, coaching next-gen developers.",
    icon: "🧙",
  },
];

export default function JourneySection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, margin: "-10% 0px" });

  return (
    <section id="journey" ref={ref} className="relative w-full px-6 md:px-16 py-32 overflow-hidden bg-black/20">
      <div className="relative z-10 w-full max-w-2xl mx-auto flex flex-col gap-12">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          className="text-center"
        >
          <span className="text-[10px] font-mono tracking-[0.3em] text-red-500 uppercase">The_Timeline: Initialized</span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-white/90 mt-2 tracking-tight">
            The Path So Far
          </h2>
          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-4" />
        </motion.div>

        {/* Timeline Content */}
        <div className="relative flex flex-col gap-0 px-2 md:px-0">
          {/* Vertical timeline line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute left-[18px] top-4 bottom-4 w-[1px] origin-top opacity-30"
            style={{ background: "linear-gradient(180deg, #D4AF37, #8B0000, transparent)" }}
          />

          {MILESTONES.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.1, duration: 0.7 }}
              className="flex gap-8 pb-12 last:pb-0 group"
            >
              {/* Dot / Icon Container */}
              <div className="flex flex-col items-center">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-sm flex-shrink-0 relative z-10 transition-all duration-500 group-hover:scale-125"
                  style={{
                    background: "rgba(8,8,8,0.9)",
                    border: "1px solid rgba(212,175,55,0.4)",
                    boxShadow: "0 0 20px rgba(212,175,55,0.15)",
                  }}
                >
                  <span className="grayscale group-hover:grayscale-0 transition-all">{m.icon}</span>
                </div>
              </div>

              {/* Card */}
              <div className="glass-card p-6 flex-1 relative overflow-hidden group-hover:bg-white/[0.03] transition-colors border-gradient-subtle">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-1 mb-3">
                  <h3 className="font-serif text-lg font-bold text-white/90 group-hover:text-[#D4AF37] transition-colors">
                    {m.title}
                  </h3>
                  <span
                    className="font-mono text-[10px] tracking-widest font-medium text-[#D4AF37]/70"
                  >
                    [{m.year}]
                  </span>
                </div>
                <p className="font-sans text-xs text-white/50 leading-relaxed group-hover:text-white/70 transition-colors">
                  {m.desc}
                </p>

                {/* Subtle border reveal on hover */}
                <div className="absolute inset-0 border border-[#D4AF37]/0 group-hover:border-[#D4AF37]/20 rounded-xl transition-all duration-700 pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .glass-card {
          background: rgba(12,12,12,0.6);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 16px;
        }
        .border-gradient-subtle {
          border: 1px solid transparent;
          background:
            linear-gradient(rgba(12,12,12,0.8), rgba(12,12,12,0.8)) padding-box,
            linear-gradient(135deg, rgba(212,175,55,0.2) 0%, rgba(139,0,0,0.1) 100%) border-box;
        }
      `}</style>
    </section>
  );
}
