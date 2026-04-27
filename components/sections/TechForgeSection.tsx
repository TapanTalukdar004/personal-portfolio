"use client";

import { motion } from "framer-motion";
import { Terminal, BrainCircuit, Code2, Cpu, Zap, FlaskConical, Building2 } from "lucide-react";

const TECH_SLUGS = [
  "cpp","python","react","nextjs","nodejs","mongodb","mysql",
  "express","tailwind","docker","supabase","git","linux","vscode",
  "pytorch","opencv","langchain","openai"
];

const JOURNEY = [
  {
    phase: "01",
    label: "DSA & Systems Foundation",
    icon: Code2,
    color: "#60a5fa",
    stack: ["C", "C++", "Data Structures", "Algorithms"],
    detail: "Built problem-solving fundamentals with competitive DSA in C/C++. Understood memory management and systems-level programming from the ground up.",
  },
  {
    phase: "02",
    label: "Full-Stack Web Development",
    icon: Zap,
    color: "#34d399",
    stack: ["React", "Next.js", "Node.js", "Express.js", "MongoDB Atlas", "MySQL", "Supabase"],
    detail: "Progressed from React to Next.js. Built full-stack MERN applications with multiple databases — MongoDB Atlas for NoSQL, MySQL for relational, and Supabase for real-time backends.",
  },
  {
    phase: "03",
    label: "ML & Computer Vision",
    icon: FlaskConical,
    color: "#a78bfa",
    stack: ["Python", "Scikit-learn", "OpenCV", "ML Algorithms", "Vision Models"],
    detail: "Built and trained ML models. Implemented real-world computer vision systems — including an Automated Attendance System using OpenCV and facial recognition.",
  },
  {
    phase: "04",
    label: "LLM, NLP & Generative AI",
    icon: BrainCircuit,
    color: "#f59e0b",
    stack: ["LangChain", "LangGraph", "AI Agents", "RAG", "NLP", "Prompt Engineering"],
    detail: "Learning the theory and application of LLMs. Exploring autonomous AI agent architectures with LangChain & LangGraph, implementing RAG pipelines, and orchestrating multi-tool workflows.",
  },
];

const INTERNSHIPS = [
  {
    icon: Terminal,
    color: "#D4AF37",
    company: "RapidInnovation",
    role: "AI / ML Trainee",
    tags: ["OpenClaw", "Ubuntu", "WSL", "Daytona", "VM Agents", "Claude", "Antigravity"],
    detail: "Real-industry AI deployment — running autonomous agent systems in Ubuntu, WSL, and VM environments. Building skills for OpenClaw gateway, creating Claude & Antigravity-compatible tool implementations.",
  },
  {
    icon: Building2,
    color: "#34d399",
    company: "IOCL",
    role: "Summer Intern",
    tags: ["Industrial Systems", "Technical Analysis"],
    detail: "Summer internship at Indian Oil Corporation Limited — gained exposure to enterprise-scale industrial systems and technical processes.",
  },
  {
    icon: FlaskConical,
    color: "#a78bfa",
    company: "NIELIT",
    role: "ML Intern",
    tags: ["Machine Learning", "Python", "Research"],
    detail: "Machine Learning internship at National Institute of Electronics & IT — applied ML algorithms to research-level problems.",
  },
];

export default function TechForgeSection() {
  return (
    <section
      id="tech-forge"
      className="relative w-full px-4 md:px-10 py-32 flex flex-col items-center overflow-hidden"
    >
      {/* ── Continuation of Smoke Fade ── */}
      <div 
        className="absolute inset-0 pointer-events-none -z-10" 
        style={{ 
          background: "linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.98) 50%, rgba(0,0,0,1) 100%)" 
        }} 
      />

      <div className="w-full max-w-6xl flex flex-col gap-16 relative z-10">

        {/* ── Header ── */}
        <div className="flex flex-col items-center text-center gap-3">
          <span className="text-[10px] font-mono tracking-[0.3em] text-red-500 animate-pulse uppercase">Tech_Forge: Initialized</span>
          <h2 className="text-3xl md:text-5xl font-serif text-white/90">The Technical Arsenal</h2>
          <div className="w-20 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
          <p className="text-sm text-white/50 max-w-xl leading-relaxed">
            A continuous learning journey — from systems programming to exploring autonomous AI workflows.
          </p>
        </div>

        {/* ══ SKILL EVOLUTION TIMELINE ══ */}
        <div className="flex flex-col gap-6">
          <h3 className="text-xs font-mono uppercase tracking-[0.3em] text-white/40">Learning_Trajectory</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {JOURNEY.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.phase}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12 }}
                  className="glass-card rounded-xl border-gradient p-6 flex flex-col gap-4 group hover:bg-white/5 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className="p-2.5 rounded-lg border"
                        style={{ color: item.color, borderColor: `${item.color}30`, background: `${item.color}12` }}
                      >
                        <Icon size={18} />
                      </div>
                      <div>
                        <p className="text-[9px] font-mono text-white/35 uppercase tracking-widest">Phase {item.phase}</p>
                        <h4 className="text-sm font-serif text-white/90">{item.label}</h4>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-white/55 leading-relaxed">{item.detail}</p>

                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {item.stack.map(s => (
                      <span
                        key={s}
                        className="text-[9px] font-mono px-2 py-0.5 rounded border"
                        style={{ color: item.color, borderColor: `${item.color}35`, background: `${item.color}10` }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ══ INDUSTRY EXPERIENCE ══ */}
        <div className="flex flex-col gap-6">
          <h3 className="text-xs font-mono uppercase tracking-[0.3em] text-white/40">Industry_Experience</h3>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* RapidInnovation - featured large */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="md:col-span-7 glass-card rounded-xl border-gradient p-7 flex flex-col gap-5 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 rounded-full blur-[40px] group-hover:bg-[#D4AF37]/10 transition-all" />
              <div className="flex items-start gap-4 relative z-10">
                <div className="p-3 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] flex-shrink-0">
                  <Terminal size={22} />
                </div>
                <div>
                  <div className="flex items-center gap-3">
                    <h4 className="text-lg font-serif text-white/90">RapidInnovation</h4>
                    <span className="text-[9px] font-mono text-green-400 border border-green-400/30 px-2 py-0.5 rounded bg-green-400/10">● Current</span>
                  </div>
                  <p className="text-sm text-[#D4AF37] font-medium">AI / ML Trainee</p>
                </div>
              </div>
              <p className="text-sm text-white/60 leading-relaxed relative z-10">
                Real-industry AI/ML deployment experience — running autonomous agent systems across Ubuntu,
                WSL, and isolated VM environments. Building production-grade tool implementations compatible
                with OpenClaw, Claude, and Antigravity ecosystems. Working with Daytona sandboxes for safe
                agent deployment and testing.
              </p>
              <div className="flex flex-wrap gap-1.5 relative z-10">
                {["OpenClaw", "Ubuntu", "WSL", "Daytona", "VM Agents", "Claude Skills", "Antigravity"].map(t => (
                  <span key={t} className="text-[9px] font-mono text-[#D4AF37] border border-[#D4AF37]/30 px-2 py-0.5 rounded bg-[#D4AF37]/8">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* IOCL + NIELIT stacked */}
            <div className="md:col-span-5 flex flex-col gap-5">
              {INTERNSHIPS.slice(1).map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.company}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.12 }}
                    className="glass-card rounded-xl border-gradient p-5 flex flex-col gap-3 group hover:bg-white/5 transition-colors flex-1"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="p-2 rounded-lg border flex-shrink-0"
                        style={{ color: item.color, borderColor: `${item.color}30`, background: `${item.color}12` }}
                      >
                        <Icon size={16} />
                      </div>
                      <div>
                        <h4 className="text-sm font-serif text-white/90">{item.company}</h4>
                        <p className="text-xs" style={{ color: item.color }}>{item.role}</p>
                      </div>
                    </div>
                    <p className="text-xs text-white/50 leading-relaxed">{item.detail}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ══ TEACHING ══ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-xl border-gradient p-7 flex flex-col md:flex-row gap-6 items-start md:items-center"
        >
          <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/30 text-purple-400 flex-shrink-0">
            <BrainCircuit size={24} />
          </div>
          <div className="flex-grow">
            <div className="flex items-center gap-3 mb-2">
              <h4 className="text-lg font-serif text-white/90">Motion AI — Technical Tutor</h4>
            </div>
            <p className="text-sm text-white/60 leading-relaxed">
              Teaching next-gen developers how to build aesthetic web products using modern AI toolchains.
              Covering <span className="text-white/85">Antigravity, Vercel, Stitch</span> for development and
              <span className="text-white/85"> Google Labs, Higgsfield</span> for AI asset creation. Bridging the
              gap between complex AI tools and practical, creative application.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 md:flex-col md:gap-1.5 flex-shrink-0">
            {["Antigravity", "Vercel", "Stitch", "Google Labs", "Higgsfield"].map(t => (
              <span key={t} className="text-[9px] font-mono text-purple-400 border border-purple-400/30 px-2 py-0.5 rounded bg-purple-400/8 whitespace-nowrap">
                {t}
              </span>
            ))}
          </div>
        </motion.div>

        {/* ══ TECH MARQUEE FOOTER ══ */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="glass-card rounded-xl border-gradient p-5 flex flex-col gap-4 overflow-hidden"
        >
          <div className="flex items-center justify-between px-1">
            <span className="text-[9px] font-mono uppercase tracking-[0.35em] text-white/30">Framework_Arsenal</span>
            <Cpu size={11} className="text-[#D4AF37]/45" />
          </div>
          <div className="relative overflow-hidden">
            {/* Left/Right fade masks */}
            <div className="absolute left-0 top-0 h-full w-16 bg-gradient-to-r from-black/60 to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-black/60 to-transparent z-10 pointer-events-none" />
            <motion.div
              className="flex gap-12 items-center w-max py-2"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
            >
              {[...TECH_SLUGS, ...TECH_SLUGS].map((slug, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 grayscale hover:grayscale-0 opacity-35 hover:opacity-100 transition-all duration-500 hover:scale-110"
                >
                  <img
                    src={`https://skillicons.dev/icons?i=${slug}`}
                    alt={slug}
                    className="h-9 w-auto"
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>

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
      `}</style>
    </section>
  );
}
