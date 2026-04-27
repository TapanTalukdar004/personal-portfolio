"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LINKS = ["Bio", "Projects", "Journey", "Contact"];
const ANCHORS: Record<string, string> = {
  Bio: "#bio",
  Projects: "#projects",
  Journey: "#journey",
  Contact: "#contact",
};

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.history.pushState(null, "", "/");
  };

  const handleScrollTo = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    const element = document.querySelector(target);
    if (element) {
      const top = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: top,
        behavior: "smooth"
      });
      setMenuOpen(false);
      window.history.pushState(null, "", target);
    }
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-6 md:px-12 py-5 transition-all duration-500"
        style={{
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          background: "rgba(2, 2, 2, 0.4)",
          borderBottom: "0.5px solid rgba(212, 175, 55, 0.15)",
        }}
      >
        {/* Portfolio Identity Logo */}
        <a
          href="/"
          onClick={scrollToTop}
          className="group relative flex items-center gap-3"
        >
          <div className="flex items-center gap-3">
            <span 
              className="text-lg md:text-xl font-black tracking-[0.15em] uppercase text-white select-none"
              style={{ fontFamily: "'Cinzel', serif" }}
            >
              NEW ERA
            </span>
            <div className="h-6 w-[1px] bg-white/20 group-hover:bg-[#D4AF37] transition-colors duration-500" />
            <span className="text-[9px] font-mono tracking-[0.4em] text-[#D4AF37] uppercase group-hover:text-white transition-colors duration-500">
              PORTFOLIO
            </span>
          </div>
        </a>

        {/* Desktop Links & CV Actions */}
        <div className="hidden md:flex items-center gap-12">
          <ul className="flex items-center gap-8">
            {LINKS.map((link) => (
              <li key={link}>
                <a
                  href={ANCHORS[link]}
                  onClick={(e) => handleScrollTo(e, ANCHORS[link])}
                  className="relative font-serif text-[10px] font-bold tracking-[0.25em] uppercase text-white/40 hover:text-white transition-all duration-500 group py-1"
                >
                  <span className="relative z-10 group-hover:drop-shadow-[0_0_8px_rgba(212,175,55,0.8)]">
                    {link}
                  </span>
                  {/* Underline Glow */}
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gradient-to-r from-[#D4AF37] to-red-600 group-hover:w-full transition-all duration-500" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4 border-l border-white/10 pl-8">
            <a 
              href="/assets/cv.pdf" 
              target="_blank"
              className="text-[9px] font-mono tracking-widest uppercase px-4 py-2 border border-[#D4AF37]/30 text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all rounded"
            >
              View_CV
            </a>
            <a 
              href="/assets/cv.pdf" 
              download
              className="text-[9px] font-mono tracking-widest uppercase px-4 py-2 bg-[#D4AF37]/10 border border-[#D4AF37]/50 text-white hover:bg-[#D4AF37]/20 transition-all rounded shadow-[0_0_15px_rgba(212,175,55,0.1)]"
            >
              Download
            </a>
          </div>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2 relative z-[101]"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <motion.span
            className="block w-6 h-[1px] bg-gold origin-center"
            animate={menuOpen ? { rotate: 45, y: 4.5 } : { rotate: 0, y: 0 }}
          />
          <motion.span
            className="block w-6 h-[1px] bg-gold"
            animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
          />
          <motion.span
            className="block w-6 h-[1px] bg-gold origin-center"
            animate={menuOpen ? { rotate: -45, y: -4.5 } : { rotate: 0, y: 0 }}
          />
        </button>
      </nav>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[99] flex flex-col items-center justify-center gap-10"
            style={{
              background: "rgba(3,3,3,0.98)",
              backdropFilter: "blur(30px)",
            }}
          >
            {LINKS.map((link, i) => (
              <motion.a
                key={link}
                href={ANCHORS[link]}
                onClick={(e) => handleScrollTo(e, ANCHORS[link])}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="text-2xl font-serif tracking-[0.4em] uppercase text-white/50 hover:text-white transition-all"
              >
                {link}
              </motion.a>
            ))}
            <div className="flex flex-col gap-4 mt-8 w-64">
              <a href="/assets/cv.pdf" target="_blank" className="text-center py-3 border border-[#D4AF37]/30 text-[#D4AF37] uppercase text-[10px] tracking-widest">View CV</a>
              <a href="/assets/cv.pdf" download className="text-center py-3 bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-white uppercase text-[10px] tracking-widest">Download CV</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .text-gradient-gold {
          background: linear-gradient(135deg, #D4AF37 0%, #FFFFFF 50%, #8B0000 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      `}</style>
    </>
  );
}
