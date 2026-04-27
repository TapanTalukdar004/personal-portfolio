"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { drawCover, loaderFrameUrl } from "@/lib/canvas-utils";

// ── Config ──────────────────────────────────────────────────────────
const LOADER_FRAMES     = 192;
const TARGET_FPS        = 21;         // max frame rate
const MS_PER_FRAME      = 1000 / TARGET_FPS; // ~47ms per frame
const BRIDGE_SRC        = "/bridge-frame.png";
const PRELOAD_BATCH     = 30;         // decode first 30 before starting
const NEAR_COMPLETE_PCT = 0.82;       // trigger hero fade at 82% of frames

const TEXTS = [
  "Analyzing Data Streams...",
  "Initializing Agentic Workflows...",
  "Forging Northeast Identity...",
];

interface LoaderProps {
  /** Fires when ~82% of frames have played — start hero title fade-in */
  onNearComplete: () => void;
  /** Fires after loader canvas + overlay fully fade out */
  onComplete: () => void;
}

export default function Loader({ onNearComplete, onComplete }: LoaderProps) {
  const canvasRef      = useRef<HTMLCanvasElement>(null);
  const imagesRef      = useRef<(HTMLImageElement | null)[]>(
    Array(LOADER_FRAMES).fill(null)
  );
  const bridgeRef      = useRef<HTMLImageElement | null>(null);
  const cancelledRef   = useRef(false);
  const nearFiredRef   = useRef(false);

  const [textIndex, setTextIndex]       = useState(0);
  const [overlayVisible, setOverlay]    = useState(true);
  const [loaderVisible, setLoader]      = useState(true); // controls whole loader opacity
  const [textVisible, setTextVisible]   = useState(true);

  // ── Decode a single frame by index (0-based) ────────────────────────
  const decodeOne = useCallback((index: number): Promise<void> =>
    new Promise((resolve) => {
      const img = new Image();
      img.src = loaderFrameUrl(index + 1);
      img
        .decode()
        .finally(() => {
          imagesRef.current[index] = img;
          resolve();
        });
    }),
  []);

  // ── Canvas resize ───────────────────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      const dpr = devicePixelRatio || 1;
      canvas.width  = window.innerWidth  * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width  = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  // ── Draw one image onto canvas ──────────────────────────────────────
  function paint(img: HTMLImageElement | null) {
    if (!img || img.naturalWidth === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    drawCover(ctx, img, canvas.width, canvas.height);
  }

  // ── Wait helper ────────────────────────────────────────────────────
  const wait = (ms: number) =>
    new Promise<void>((r) => setTimeout(r, ms));

  // ── Frame-by-frame playback ─────────────────────────────────────────
  // Advances one frame at a time, waiting for the frame to be decoded
  // before drawing it. This guarantees no skipping and no stuck frames.
  async function playSequence() {
    const NEAR_FRAME = Math.floor(LOADER_FRAMES * NEAR_COMPLETE_PCT);
    let lastFrameAt = performance.now();

    for (let i = 0; i < LOADER_FRAMES; i++) {
      if (cancelledRef.current) return;

      // Wait for this specific frame to finish decoding
      while (!imagesRef.current[i] || imagesRef.current[i]!.naturalWidth === 0) {
        if (cancelledRef.current) return;
        await wait(6); // poll every 6ms
      }

      // Throttle to TARGET_FPS — don't draw faster than 21fps
      const now   = performance.now();
      const delta = now - lastFrameAt;
      if (delta < MS_PER_FRAME) {
        await wait(MS_PER_FRAME - delta);
      }
      if (cancelledRef.current) return;

      paint(imagesRef.current[i]);
      lastFrameAt = performance.now();

      // Fire hero fade-in at 82% through the sequence
      if (i >= NEAR_FRAME && !nearFiredRef.current) {
        nearFiredRef.current = true;
        onNearComplete();
        // Start hiding text overlay text too
        setTextVisible(false);
      }
    }

    // ── Sequence complete ──────────────────────────────────────────────
    if (cancelledRef.current) return;

    // Freeze on last frame briefly
    await wait(300);
    if (cancelledRef.current) return;

    // Swap to bridge frame — scroll canvas is already showing it underneath
    // so this is a seamless same-image swap
    paint(bridgeRef.current);
    await wait(200);
    if (cancelledRef.current) return;

    // Fade out the ENTIRE loader (canvas + overlay together)
    setLoader(false);
    // onComplete fires after fade-out transition (0.7s)
    await wait(750);
    if (!cancelledRef.current) onComplete();
  }

  // ── Main run ────────────────────────────────────────────────────────
  useEffect(() => {
    cancelledRef.current = false;

    async function run() {
      // 1. Decode bridge frame in background from the start
      const bridgePromise = new Promise<void>((res) => {
        const img = new Image();
        img.src = BRIDGE_SRC;
        img.decode().finally(() => {
          bridgeRef.current = img;
          res();
        });
      });

      // 2. Decode first PRELOAD_BATCH before starting playback
      await Promise.all(
        Array.from({ length: PRELOAD_BATCH }, (_, i) => decodeOne(i))
      );
      if (cancelledRef.current) return;

      // 3. Draw first frame immediately — no black flash
      paint(imagesRef.current[0]);

      // 4. Start background decode of remaining frames (chunks of 8)
      const remaining = Array.from(
        { length: LOADER_FRAMES - PRELOAD_BATCH },
        (_, i) => i + PRELOAD_BATCH
      );
      (async () => {
        const CHUNK = 8;
        for (let i = 0; i < remaining.length; i += CHUNK) {
          if (cancelledRef.current) break;
          await Promise.all(
            remaining.slice(i, i + CHUNK).map(decodeOne)
          );
          await wait(0); // yield to main thread
        }
        await bridgePromise;
      })();

      // 5. Start frame-by-frame playback
      await playSequence();
    }

    run();
    return () => { cancelledRef.current = true; };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Text cycling ────────────────────────────────────────────────────
  useEffect(() => {
    const id = setInterval(
      () => setTextIndex((i) => (i + 1) % TEXTS.length),
      2800
    );
    return () => clearInterval(id);
  }, []);

  return (
    // Whole loader fades out as one unit — canvas + overlay together
    <motion.div
      className="fixed inset-0"
      style={{ zIndex: 48 }}
      animate={{ opacity: loaderVisible ? 1 : 0 }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
    >
      {/* Frame canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0"
        style={{ width: "100%", height: "100%" }}
      />

      {/* Overlay: vignette + text */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ zIndex: 1 }}
      >
        {/* Radial vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 28%, rgba(5,5,5,0.6) 100%)",
          }}
        />

        {/* Text + progress bar */}
        <AnimatePresence>
          {textVisible && (
            <motion.div
              className="relative z-10 flex flex-col items-center gap-5 px-4"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, filter: "blur(8px)", transition: { duration: 0.8 } }}
            >
              <AnimatePresence mode="wait">
                <motion.p
                  key={textIndex}
                  initial={{ opacity: 0, filter: "blur(10px)", y: 8 }}
                  animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                  exit={{ opacity: 0, filter: "blur(10px)", y: -8 }}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                  className="loader-text text-gradient-gold"
                >
                  {TEXTS[textIndex]}
                </motion.p>
              </AnimatePresence>

              {/* Progress bar — visual estimation synced to total frame count */}
              <div className="w-52 h-[1px] bg-white/10 relative overflow-hidden rounded-full">
                <motion.div
                  className="absolute left-0 top-0 h-full rounded-full"
                  style={{ background: "linear-gradient(90deg, #D4AF37, #8B0000)" }}
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{
                    duration: (LOADER_FRAMES / TARGET_FPS) * 1.08,
                    ease: "linear",
                  }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
