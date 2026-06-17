"use client";

import { useEffect, useRef } from "react";
import { useMousePosition } from "@/hooks/use-mouse-position";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  hue: number;
}

export function MouseTracker() {
  const { x, y } = useMousePosition();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: 0, y: 0, mx: 0, my: 0 });

  useEffect(() => {
    mouseRef.current.x = x;
    mouseRef.current.y = y;
  }, [x, y]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    let frameId: number;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const { x: cx, y: cy } = mouseRef.current;
      if (cx || cy) {
        mouseRef.current.mx += (cx - mouseRef.current.mx) * 0.1;
        mouseRef.current.my += (cy - mouseRef.current.my) * 0.1;
      }

      const now = Date.now();
      for (let i = 0; i < 2; i++) {
        particlesRef.current.push({
          x: mouseRef.current.mx + (Math.random() - 0.5) * 10,
          y: mouseRef.current.my + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5 - 0.3,
          life: 0,
          maxLife: 40 + Math.random() * 30,
          size: 1.5 + Math.random() * 2,
          hue: 250 + Math.random() * 30,
        });
      }

      particlesRef.current = particlesRef.current.filter((p) => {
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.01;
        p.vx *= 0.99;

        const progress = p.life / p.maxLife;
        const alpha = 1 - progress;
        const scale = 1 - progress * 0.5;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * scale, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 70%, 65%, ${alpha * 0.6})`;
        ctx.fill();

        return p.life < p.maxLife;
      });

      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-40"
      />
      <div
        className="fixed inset-0 pointer-events-none z-50"
        style={{ transform: `translate(${x}px, ${y}px)` }}
      >
        <div className="relative w-full h-full">
          <div className="absolute -top-2 -left-2 w-4 h-4 rounded-full border-2 border-primary/60 bg-primary/10 transition-transform duration-300" />
          <div className="absolute -top-1 -left-1 w-2 h-2 rounded-full bg-primary/40" />
        </div>
      </div>
    </>
  );
}
