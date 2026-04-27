"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

export default function ContactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, margin: "-10% 0px" });
  const [copied, setCopied] = useState(false);

  const EMAIL = "tapan.talukdar.cse@gmail.com";

  const copy = () => {
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const LINKS = [
    { label: "GitHub", icon: "🐙", href: "https://github.com/TapanTalukdar004" },
    { label: "LinkedIn", icon: "💼", href: "https://linkedin.com/in/tapan-talukdar004/" },
    { label: "Twitter / X", icon: "🐦", href: "https://twitter.com/" },
  ];

  return (
    <section id="contact" ref={ref} className="section-panel px-6 md:px-16">
      <div className="relative z-10 w-full max-w-xl mx-auto flex flex-col items-center gap-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
        >
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-gradient-gold tracking-widest">
            Contact
          </h2>
          <p className="font-sans text-xs tracking-[0.3em] text-white/30 uppercase mt-2">
            Let&apos;s build something extraordinary
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ delay: 0.15, duration: 0.8 }}
          className="glass-card p-8 w-full flex flex-col items-center gap-6"
        >
          <p className="font-sans text-sm text-white/60 leading-relaxed">
            Open to AI engineering collaborations, internships, and building
            the next generation of intelligent systems.
          </p>

          {/* Email */}
          <button
            onClick={copy}
            className="group flex items-center gap-3 px-6 py-3 rounded-xl transition-all duration-300 w-full justify-center"
            style={{
              background: "rgba(212,175,55,0.08)",
              border: "1px solid rgba(212,175,55,0.3)",
            }}
          >
            <span className="font-sans text-sm text-gold/80 tracking-wider">{EMAIL}</span>
            <span className="text-xs text-white/30 group-hover:text-gold transition-colors">
              {copied ? "✅ Copied!" : "📋"}
            </span>
          </button>

          {/* Social links */}
          <div className="flex gap-4 w-full justify-center">
            {LINKS.map(({ label, icon, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1.5 p-4 rounded-xl flex-1 transition-all duration-300 hover:scale-105"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(212,175,55,0.12)",
                }}
              >
                <span className="text-xl">{icon}</span>
                <span className="font-sans text-[10px] text-white/40 tracking-wider">{label}</span>
              </a>
            ))}
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.5 }}
          className="font-sans text-[10px] text-white/20 tracking-widest"
        >
          © 2025 Tapan Talukdar · Forged in NE India
        </motion.p>
      </div>
    </section>
  );
}
