"use client";

import { motion } from "framer-motion";

interface HeroSectionProps {
  loaderDone: boolean;
}

export default function HeroSection({ loaderDone }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="section-panel relative flex flex-col items-center justify-center"
    >
      <div className="relative z-10 text-center px-4 flex flex-col items-center gap-4">
        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={loaderDone ? { opacity: 1, scale: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="font-serif font-black leading-none tracking-widest select-none"
          style={{ fontSize: "clamp(2.8rem, 9vw, 8rem)" }}
        >
          <span className="text-gradient-gold">TAPAN</span>{" "}
          <span className="text-white">TALUKDAR</span>
        </motion.h1>

        {/* Divider line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={loaderDone ? { scaleX: 1 } : {}}
          transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="w-32 h-[1px] origin-center"
          style={{ background: "linear-gradient(90deg, transparent, #D4AF37, transparent)" }}
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={loaderDone ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.75 }}
          className="font-sans text-sm md:text-base tracking-[0.3em] text-white/60 uppercase"
        >
          Aspiring AI Engineer&nbsp;&middot;&nbsp;AI Systems Explorer&nbsp;&middot;&nbsp;NE India
        </motion.p>

        {/* Badge row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={loaderDone ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
          className="flex flex-wrap gap-3 justify-center mt-2"
        >
          {["LLMs", "LangChain", "AI Agents", "Flutter", "Next.js"].map((tag) => (
            <span
              key={tag}
              className="font-sans text-xs tracking-widest px-3 py-1 rounded-full border"
              style={{
                borderColor: "rgba(212,175,55,0.3)",
                background: "rgba(212,175,55,0.06)",
                color: "rgba(212,175,55,0.8)",
              }}
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={loaderDone ? { opacity: 1 } : {}}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-sans text-[10px] tracking-[0.4em] text-white/30 uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          className="w-[1px] h-8"
          style={{ background: "linear-gradient(180deg, #D4AF37, transparent)" }}
        />
      </motion.div>
    </section>
  );
}
