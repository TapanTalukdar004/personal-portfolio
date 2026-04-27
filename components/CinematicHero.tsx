"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { drawCover, loaderFrameUrl, scrollFrameUrl } from "@/lib/canvas-utils";

gsap.registerPlugin(ScrollTrigger);

// ── Config ──────────────────────────────────────────────────────────
const LOADER_FRAMES  = 192;
const TARGET_FPS     = 21;
const MS_PER_FRAME   = 1000 / TARGET_FPS;
const SCROLL_FRAMES  = 181;
const PRELOAD_BATCH  = 30;

const LOADING_TEXTS = [
  "Analyzing Data Streams...",
  "Initializing Agentic Workflows...",
  "Forging Northeast Identity...",
];

const ROTATING_TITLES = [
  "Building Generative AI Solutions",
  "Full-Stack AI Engineer",
  "Exploring Agentic Workflows"
];

type Phase = "loading" | "hero" | "scroll-ready";

interface Props {
  onScrollReady: () => void;
}

const CYPHERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";
function ScrambleText({ text, duration = 1.5 }: { text: string; duration?: number }) {
  const [displayText, setDisplayText] = useState(text);

  useEffect(() => {
    let iteration = 0;
    let interval: NodeJS.Timeout;
    
    const animate = () => {
        clearInterval(interval);
        iteration = 0;
        interval = setInterval(() => {
            setDisplayText((prev) => 
                text.split("")
                    .map((char, index) => {
                        if (char === " ") return " ";
                        if (index < iteration) {
                            return text[index];
                        }
                        return CYPHERS[Math.floor(Math.random() * CYPHERS.length)];
                    })
                    .join("")
            );

            if (iteration >= text.length) {
                clearInterval(interval);
            }
            iteration += text.length / (duration * 30);
        }, 1000 / 30);
    };

    animate();
    
    return () => clearInterval(interval);
  }, [text, duration]);

  return <>{displayText}</>;
}

interface Props {
  onScrollReady: () => void;
}

export default function CinematicHero({ onScrollReady }: Props) {
  const canvasRef   = useRef<HTMLCanvasElement>(null);
  const heroRef     = useRef<HTMLDivElement>(null);
  const overlayRef  = useRef<HTMLDivElement>(null);
  const loaderImgs  = useRef<(HTMLImageElement | null)[]>(Array(LOADER_FRAMES).fill(null));
  const scrollImgs  = useRef<(HTMLImageElement | null)[]>(Array(SCROLL_FRAMES).fill(null));
  const cancelRef   = useRef(false);
  const curScrollF  = useRef(-1);

  const [phase, setPhase]       = useState<Phase>("loading");
  const [textIdx, setTextIdx]   = useState(0);
  const [rotatorIdx, setRotatorIdx] = useState(0);

  // ── Resize canvas ─────────────────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      const dpr = devicePixelRatio || 1;
      canvas.width  = window.innerWidth  * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width  = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      // Re-paint the appropriate frame if resized
      if (phase !== "loading") {
        if (curScrollF.current === -1) {
            paint(loaderImgs.current[LOADER_FRAMES - 1]);
        } else {
            paint(scrollImgs.current[curScrollF.current]);
        }
      }
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [phase]);

  // ── Paint helper ──────────────────────────────────────────────────
  const paint = useCallback((img: HTMLImageElement | null) => {
    if (!img || img.naturalWidth === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    drawCover(ctx, img, canvas.width, canvas.height);
  }, []);

  // ── Decode one image ──────────────────────────────────────────────
  const decodeOne = useCallback(
    (src: string, store: Array<HTMLImageElement | null>, idx: number): Promise<void> =>
      new Promise((res) => {
        const img = new Image();
        img.src = src;
        img.decode().finally(() => { store[idx] = img; res(); });
      }),
    []
  );

  const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

  // ── Main orchestration ────────────────────────────────────────────
  useEffect(() => {
    cancelRef.current = false;

    async function run() {
      // First PRELOAD_BATCH loader frames
      await Promise.all(
        Array.from({ length: PRELOAD_BATCH }, (_, i) =>
          decodeOne(loaderFrameUrl(i + 1), loaderImgs.current, i)
        )
      );
      if (cancelRef.current) return;

      // Draw first frame instantly
      paint(loaderImgs.current[0]);

      // Background: decode rest of loader + all scroll frames
      (async () => {
        const CHUNK = 8;
        for (let i = PRELOAD_BATCH; i < LOADER_FRAMES; i += CHUNK) {
          if (cancelRef.current) break;
          await Promise.all(
            Array.from({ length: Math.min(CHUNK, LOADER_FRAMES - i) }, (_, k) =>
              decodeOne(loaderFrameUrl(i + k + 1), loaderImgs.current, i + k)
            )
          );
          await wait(0);
        }
        for (let i = 0; i < SCROLL_FRAMES; i++) {
          if (cancelRef.current) break;
          await decodeOne(scrollFrameUrl(i + 1), scrollImgs.current, i);
        }
      })();

      // ── Frame-by-frame playback ────────────────────────────────────
      let lastAt = performance.now();

      for (let i = 0; i < LOADER_FRAMES; i++) {
        if (cancelRef.current) return;

        // Wait for frame to decode
        while (!loaderImgs.current[i] || loaderImgs.current[i]!.naturalWidth === 0) {
          if (cancelRef.current) return;
          await wait(6);
        }

        // Throttle to TARGET_FPS
        const delta = performance.now() - lastAt;
        if (delta < MS_PER_FRAME) await wait(MS_PER_FRAME - delta);
        if (cancelRef.current) return;

        paint(loaderImgs.current[i]);
        lastAt = performance.now();

        // Start darkening the background smoothly during the running sequence (at 80% mark)
        if (i === Math.floor(LOADER_FRAMES * 0.8)) {
            gsap.to(overlayRef.current, { opacity: 0.7, duration: 2.5, ease: "power2.inOut" });
        }
      }

      if (cancelRef.current) return;

      // We are at the absolute last frame. Freeze here.
      setPhase("hero");

      // ── Cinematic Bloom Sync ─────────────────────────────────────────
      const tl = gsap.timeline({
        onComplete: () => {
          if (!cancelRef.current) {
            setPhase("scroll-ready");
            onScrollReady();
          }
        }
      });

      // Show container immediately, but keep children hidden for stagger
      tl.to(heroRef.current, { opacity: 1, duration: 0.1 });
      
      const heroChildren = heroRef.current?.children;
      if (heroChildren) {
          tl.fromTo(
              heroChildren,
              { opacity: 0, filter: "blur(20px)", textShadow: "0px 0px 0px rgba(188, 19, 31, 0)" },
              { opacity: 1, filter: "blur(0px)", duration: 2, stagger: 0.3, ease: "power2.inOut" }
          );
          tl.to(heroChildren, {
              textShadow: "0px 0px 20px rgba(188, 19, 31, 0.4)",
              duration: 3,
              ease: "power2.inOut"
          }, "<0.5");
      } else {
          tl.to({}, { duration: 2 });
      }

    }

    run();
    return () => { cancelRef.current = true; };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Text cycling ──────────────────────────────────────────────────
  useEffect(() => {
    const id = setInterval(() => setTextIdx((i) => (i + 1) % LOADING_TEXTS.length), 2800);
    return () => clearInterval(id);
  }, []);

  // ── Profession Rotator ────────────────────────────────────────────
  useEffect(() => {
    if (phase === "loading") return;
    const id = setInterval(() => setRotatorIdx((i) => (i + 1) % ROTATING_TITLES.length), 4500);
    return () => clearInterval(id);
  }, [phase]);

  // ── GSAP ScrollTrigger ────────────────────────────────────────────
  useGSAP(() => {
    if (phase !== "scroll-ready") return;

    ScrollTrigger.create({
      trigger: "#animation-spacer",
      start: "top top",
      end: "bottom top", // Sequence terminates as BioSection reaches the top
      scrub: 2, // Slower, smoother scrubbing
      snap: {
        snapTo: [0, 1], // Auto-scrolls to the end of the sequence
        duration: { min: 3, max: 4.5 }, // Slower transition duration
        ease: "power2.inOut"
      },
      onUpdate: (self) => {
        if (self.progress === 0) {
          paint(loaderImgs.current[LOADER_FRAMES - 1]);
          curScrollF.current = -1;
          return;
        }
        
        // Ensure consistent 24fps mapping regardless of scroll speed
        const fi = Math.min(Math.floor(self.progress * (SCROLL_FRAMES - 1)), SCROLL_FRAMES - 1);
        if (fi !== curScrollF.current) {
          curScrollF.current = fi;
          requestAnimationFrame(() => paint(scrollImgs.current[fi]));
        }
      },
    });

    // Fade out hero text and dark overlay as we scroll towards Bio
    if (heroRef.current) {
      gsap.to(heroRef.current, {
        y: -100,
        opacity: 0,
        scrollTrigger: {
          trigger: "#scroll-container",
          start: "top top",
          end: "60vh top",
          scrub: true,
        }
      });
    }

    // Terminate sequence: Dim the background as we reach the Bio section
    if (canvasRef.current) {
      gsap.to(canvasRef.current, {
        opacity: 0.4, // Dimmer, but brighter than before, for better text readability
        filter: "blur(0px)", // Removed blur
        scrollTrigger: {
          trigger: "#bio",
          start: "top bottom",
          end: "top center",
          scrub: true,
        }
      });
    }

    // Sync dark overlay fade-out to return to natural lighting if needed
    if (overlayRef.current) {
      gsap.to(overlayRef.current, {
        opacity: 0,
        scrollTrigger: {
          trigger: "#scroll-container",
          start: "top top",
          end: "80vh top",
          scrub: true,
        }
      });
    }
    
    if (overlayRef.current) {
      gsap.to(overlayRef.current, {
        opacity: 0,
        scrollTrigger: {
          trigger: "#scroll-container",
          start: "top top",
          end: "15% top",
          scrub: true,
        }
      });
    }

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, { dependencies: [phase] });

  return (
    <>
      {/* ── THE ONE PERSISTENT CANVAS ─────────────────────────────── */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0"
        style={{
          zIndex: 0,
          width: "100%",
          height: "100%",
        }}
      />

      {/* ── UNIFIED OVERLAY (loading text + hero text, no swap) ──────── */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{ zIndex: 10, pointerEvents: "none" }}
      >
        {/* Standard Radial Vignette - Always On */}
        <div
          className="absolute inset-0 hidden md:block"
          style={{ background: "radial-gradient(ellipse at center, transparent 25%, rgba(5,5,5,0.65) 100%)" }}
        />

        {/* Text Focus Overlay (Controlled by GSAP during the last 20% of video) */}
        <div
          ref={overlayRef}
          className="absolute inset-0 opacity-0"
        >
          {/* Universal Darken (Visible on both PC and Mobile) */}
          <div className="absolute inset-0 bg-black/60" />

          {/* Desktop: Extra dark on the right for text contrast */}
          <div
            className="absolute inset-0 hidden md:block"
            style={{ background: "linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.9) 100%)" }}
          />
          {/* Mobile: Extra dark on the bottom for text contrast */}
          <div
            className="absolute inset-0 md:hidden bg-gradient-to-t from-black via-black/70 to-transparent"
          />
        </div>

        {/* LOADING TEXT */}
        <AnimatePresence>
          {phase === "loading" && (
            <motion.div
              className="absolute flex flex-col items-center gap-5 px-4"
              exit={{ opacity: 0, filter: "blur(10px)", y: -12, transition: { duration: 0.9 } }}
            >
              <AnimatePresence mode="wait">
                <motion.p
                  key={textIdx}
                  initial={{ opacity: 0, filter: "blur(10px)", y: 8 }}
                  animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                  exit={{ opacity: 0, filter: "blur(10px)", y: -8 }}
                  transition={{ duration: 0.55 }}
                  className="loader-text text-gradient-gold"
                >
                  {LOADING_TEXTS[textIdx]}
                </motion.p>
              </AnimatePresence>

              <div className="w-52 h-[1px] bg-white/10 relative overflow-hidden rounded-full">
                <motion.div
                  className="absolute left-0 top-0 h-full rounded-full"
                  style={{ background: "linear-gradient(90deg, #D4AF37, #8B0000)" }}
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: (LOADER_FRAMES / TARGET_FPS) * 1.06, ease: "linear" }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* HERO TEXT — smooth staggered fade-in via GSAP timeline */}
        <div
          ref={heroRef}
          className="absolute inset-x-0 md:inset-x-auto md:right-[2%] top-[55%] md:top-1/2 -translate-y-1/2 w-full md:w-1/2 flex flex-col items-center md:items-end gap-5 opacity-0 px-6 text-center md:text-right"
          style={{ willChange: "opacity, transform, filter" }}
        >
          {/* Hand-drawn style greeting "Hi, I am" */}
          <div className="mb-2 md:mb-[-1.5rem] mr-2 flex justify-center md:justify-end w-full relative z-10">
            <motion.div
               initial={{ clipPath: "polygon(0 0, 0% 0, 0% 100%, 0 100%)", opacity: 0 }}
               animate={phase === "scroll-ready" || phase === "hero" ? { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)", opacity: 1 } : { clipPath: "polygon(0 0, 0% 0, 0% 100%, 0 100%)", opacity: 0 }}
               transition={{ duration: 1.5, ease: "easeInOut", delay: 1.0 }}
               className="text-5xl md:text-7xl tracking-wide pr-4 pb-2"
               style={{ 
                 fontFamily: "'Great Vibes', cursive",
                 background: "linear-gradient(90deg, #D4AF37 0%, #FFF8DC 50%, #D4AF37 100%)",
                 WebkitBackgroundClip: "text",
                 WebkitTextFillColor: "transparent",
                 filter: "drop-shadow(0px 4px 10px rgba(212,175,55,0.4))",
                 lineHeight: 1.2
               }}
            >
              Hi, I am
            </motion.div>
          </div>

          {/* Main title */}
          <h1 className="font-serif font-black leading-[0.95] tracking-[0.1em] select-none text-gradient-gold text-[13vw] md:text-[min(8vw,6.5rem)] drop-shadow-2xl">
            TAPAN<br className="md:hidden" />
            <span className="text-white hidden md:inline"> </span>
            <span style={{
              background: "linear-gradient(135deg, #FFFFFF 20%, #FDF5E6 45%, #D4AF37 75%, #FFFFFF 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              filter: "drop-shadow(0px 4px 12px rgba(0,0,0,0.5))"
            }}>TALUKDAR</span>
          </h1>

          {/* Dynamic Subtitle with Scramble */}
          <div className="h-10 md:h-10 relative w-full flex justify-center md:justify-end mt-2">
            <AnimatePresence mode="wait">
              <motion.p
                key={rotatorIdx}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="font-sans text-[11px] sm:text-sm md:text-lg tracking-[0.15em] md:tracking-[0.2em] text-[#D4AF37] font-medium absolute md:right-0 text-center md:text-right leading-tight max-w-[90vw] md:max-w-none"
              >
                <ScrambleText text={ROTATING_TITLES[rotatorIdx]} duration={1.2} />
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Mission Statement */}
          <p className="font-sans text-xs md:text-sm tracking-wider text-white/50 italic max-w-md hidden md:block mt-6 border-l-2 border-[#D4AF37]/50 pl-4">
            "Exploring the intersection of industrial processes and autonomous AI workflows."
          </p>
        </div>
      </div>

      {/* Scroll hint — only after loading is done */}
      <AnimatePresence>
        {phase === "scroll-ready" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ duration: 1.5, ease: "easeIn" }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            style={{ zIndex: 10, pointerEvents: "none" }}
          >
            <span className="font-sans font-thin text-[10px] tracking-[0.4em] text-gradient-gold uppercase drop-shadow-lg"
                  style={{ textShadow: "0 0 8px rgba(212,175,55,0.6)" }}
            >
              Scroll
            </span>
            <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-4 w-4 text-[#D4AF37] animate-bounce"
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor" 
                strokeWidth={2}
                style={{ filter: "drop-shadow(0 0 6px rgba(212,175,55,0.6))" }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
