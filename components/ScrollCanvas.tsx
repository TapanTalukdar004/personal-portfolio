"use client";

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { drawCover, scrollFrameUrl } from "@/lib/canvas-utils";

gsap.registerPlugin(ScrollTrigger);

const SCROLL_FRAMES = 32;
const BRIDGE_SRC    = "/bridge-frame.png";

export interface ScrollCanvasHandle {
  showFirstFrame: () => void;
}

interface ScrollCanvasProps {
  loaderDone: boolean;
}

const ScrollCanvas = forwardRef<ScrollCanvasHandle, ScrollCanvasProps>(
  ({ loaderDone }, ref) => {
    const canvasRef       = useRef<HTMLCanvasElement>(null);
    const imagesRef       = useRef<(HTMLImageElement | null)[]>(
      Array(SCROLL_FRAMES).fill(null)
    );
    const bridgeRef       = useRef<HTMLImageElement | null>(null);
    const currentFrameRef = useRef(-1); // -1 = bridge frame
    const rafPendingRef   = useRef(false);

    useImperativeHandle(ref, () => ({
      showFirstFrame() {
        renderFrame(-1);
      },
    }));

    // ── Canvas resize ───────────────────────────────────────────────
    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = devicePixelRatio || 1;

      const resize = () => {
        canvas.width  = window.innerWidth  * dpr;
        canvas.height = window.innerHeight * dpr;
        canvas.style.width  = `${window.innerWidth}px`;
        canvas.style.height = `${window.innerHeight}px`;
        // Re-draw current frame on resize
        renderFrame(currentFrameRef.current);
      };
      resize();
      window.addEventListener("resize", resize);
      return () => window.removeEventListener("resize", resize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // ── Preload bridge + all scroll frames ──────────────────────────
    useEffect(() => {
      // Bridge frame — shown as static hero before scroll starts
      const bridge = new Image();
      bridge.onload = () => {
        bridgeRef.current = bridge;
        // Pre-draw immediately (invisible until loaderDone)
        renderFrame(-1);
      };
      bridge.src = BRIDGE_SRC;

      // Scroll sequence frames
      for (let i = 0; i < SCROLL_FRAMES; i++) {
        const img = new Image();
        img.onload = () => {
          imagesRef.current[i] = img;
        };
        img.src = scrollFrameUrl(i + 1);
      }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // ── Draw a frame (index -1 = bridge, 0+ = scroll sequence) ─────
    function renderFrame(index: number) {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const img = index === -1
        ? bridgeRef.current
        : imagesRef.current[index];

      if (!img || !img.complete || img.naturalWidth === 0) return;

      currentFrameRef.current = index;
      drawCover(ctx, img, canvas.width, canvas.height);
    }

    // ── GSAP ScrollTrigger scrub ────────────────────────────────────
    useGSAP(() => {
      if (!loaderDone) return;

      ScrollTrigger.create({
        trigger: "#scroll-container",
        start:   "top top",
        end:     "bottom bottom",
        scrub:   1.2, // slight lag for cinematic feel
        onUpdate: (self) => {
          if (self.progress === 0) {
            // Still at top — show bridge frame
            if (currentFrameRef.current !== -1) {
              requestAnimationFrame(() => renderFrame(-1));
            }
            return;
          }

          const frameIndex = Math.min(
            Math.floor(self.progress * SCROLL_FRAMES),
            SCROLL_FRAMES - 1
          );

          if (frameIndex !== currentFrameRef.current && !rafPendingRef.current) {
            rafPendingRef.current = true;
            requestAnimationFrame(() => {
              renderFrame(frameIndex);
              rafPendingRef.current = false;
            });
          }
        },
      });

      return () => {
        ScrollTrigger.getAll().forEach((t) => t.kill());
      };
    }, { dependencies: [loaderDone] });

    return (
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full"
        style={{
          zIndex: 0,
          opacity: 1, // always visible — sits under loader (z-48) until loader fades out
        }}
      />
    );
  }
);

ScrollCanvas.displayName = "ScrollCanvas";
export default ScrollCanvas;
