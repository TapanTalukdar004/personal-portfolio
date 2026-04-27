"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  life: number; // 0 → 1
  lifeSpeed: number;
  color: string;
}

const COLORS = ["#D4AF37", "#C9A227", "#8B0000", "#B22222"];
const POOL = 70;

function createParticle(w: number, h: number): Particle {
  return {
    x: Math.random() * w,
    y: h + Math.random() * 20,
    vx: (Math.random() - 0.5) * 0.6,
    vy: -(0.4 + Math.random() * 1.2),
    size: 0.8 + Math.random() * 2.2,
    opacity: 0,
    life: 0,
    lifeSpeed: 0.003 + Math.random() * 0.004,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
  };
}

export default function EmberCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    let raf: number;

    const resize = () => {
      canvas.width = window.innerWidth * devicePixelRatio;
      canvas.height = window.innerHeight * devicePixelRatio;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    };
    resize();
    window.addEventListener("resize", resize);

    const W = () => canvas.width;
    const H = () => canvas.height;

    const particles: Particle[] = Array.from({ length: POOL }, () =>
      createParticle(W(), H())
    );

    function draw() {
      ctx.clearRect(0, 0, W(), H());

      for (const p of particles) {
        p.life += p.lifeSpeed;
        p.x += p.vx + Math.sin(p.life * 8) * 0.3;
        p.y += p.vy;

        // fade in 0–30%, full 30–70%, fade out 70–100%
        if (p.life < 0.3) p.opacity = p.life / 0.3;
        else if (p.life < 0.7) p.opacity = 1;
        else p.opacity = 1 - (p.life - 0.7) / 0.3;

        if (p.life >= 1 || p.y < -10) {
          Object.assign(p, createParticle(W(), H()));
          continue;
        }

        ctx.globalAlpha = p.opacity * 0.6;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * devicePixelRatio, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    }

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 1 }}
    />
  );
}
