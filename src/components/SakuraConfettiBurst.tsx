"use client";

import React, { useEffect, useRef } from "react";

interface SakuraConfettiBurstProps {
  /** Incrementing key triggers a fresh ~950ms sakura & firework confetti burst */
  triggerKey: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  gravity: number;
  drag: number;
  size: number;
  rotation: number;
  vRot: number;
  color: string;
  kind: "sakura" | "confetti" | "spark";
  life: number;
  maxLife: number;
}

const SAKURA_COLORS = ["#fda4af", "#fecdd3", "#fb7185", "#f9a8d4"];
const CONFETTI_COLORS = ["#E5C687", "#c41e2a", "#f59e0b", "#fde68a", "#ffffff", "#e12635"];

export function SakuraConfettiBurst({ triggerKey }: SakuraConfettiBurstProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (triggerKey <= 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const particles: Particle[] = [];
    const DURATION_MS = 950;

    // 1. Left & Right celebratory confetti + sakura cannons
    const spawnCannon = (originX: number, originY: number, dirX: number) => {
      for (let i = 0; i < 36; i++) {
        const angle = (dirX > 0 ? -0.95 : -2.19) + (Math.random() - 0.5) * 0.9;
        const speed = 11 + Math.random() * 14;
        const isSakura = i % 2 === 0;
        particles.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 3,
          gravity: isSakura ? 0.34 : 0.48,
          drag: 0.965,
          size: isSakura ? 6 + Math.random() * 5 : 4 + Math.random() * 4.5,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.32,
          color: isSakura
            ? SAKURA_COLORS[i % SAKURA_COLORS.length]
            : CONFETTI_COLORS[i % CONFETTI_COLORS.length],
          kind: isSakura ? "sakura" : "confetti",
          life: 0,
          maxLife: 760 + Math.random() * 220,
        });
      }
    };

    // 2. Fast top sakura shower falling across the dialog
    for (let i = 0; i < 34; i++) {
      const isSakura = i % 3 !== 0;
      particles.push({
        x: Math.random() * width,
        y: -15 - Math.random() * 90,
        vx: (Math.random() - 0.5) * 5,
        vy: 10 + Math.random() * 11,
        gravity: 0.25,
        drag: 0.985,
        size: isSakura ? 6 + Math.random() * 6 : 4 + Math.random() * 4,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.28,
        color: isSakura
          ? SAKURA_COLORS[i % SAKURA_COLORS.length]
          : CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        kind: isSakura ? "sakura" : "confetti",
        life: 0,
        maxLife: 780 + Math.random() * 200,
      });
    }

    // 3. Two mini Hanabi firework bursts near upper-left & upper-right of the dialog
    const spawnHanabi = (cx: number, cy: number) => {
      for (let i = 0; i < 24; i++) {
        const angle = (Math.PI * 2 * i) / 24 + (Math.random() - 0.5) * 0.12;
        const speed = 5 + Math.random() * 7;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          gravity: 0.18,
          drag: 0.93,
          size: 2.5 + Math.random() * 2.5,
          rotation: 0,
          vRot: 0,
          color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
          kind: "spark",
          life: 0,
          maxLife: 650 + Math.random() * 220,
        });
      }
    };

    spawnCannon(width * 0.14, height * 0.55, 1);
    spawnCannon(width * 0.86, height * 0.55, -1);
    spawnHanabi(width * 0.3, height * 0.24);
    spawnHanabi(width * 0.7, height * 0.24);

    let rafId = 0;
    const startTime = performance.now();
    let prevTime = startTime;

    const drawSakuraPetal = (size: number, color: string) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, -size);
      ctx.bezierCurveTo(size * 0.85, -size * 0.4, size * 0.75, size * 0.65, 0, size);
      ctx.bezierCurveTo(-size * 0.75, size * 0.65, -size * 0.85, -size * 0.4, 0, -size);
      ctx.fill();
    };

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const dt = Math.min(32, now - prevTime);
      const step = dt / 16.67;
      prevTime = now;

      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.life += dt;
        if (p.life >= p.maxLife) continue;

        p.vx *= Math.pow(p.drag, step);
        p.vy = p.vy * Math.pow(p.drag, step) + p.gravity * step;
        p.x += p.vx * step;
        p.y += p.vy * step;
        p.rotation += p.vRot * step;

        const progress = p.life / p.maxLife;
        const alpha = progress < 0.7 ? 1 : Math.max(0, (1 - progress) / 0.3);

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        if (p.kind === "sakura") {
          drawSakuraPetal(p.size, p.color);
        } else if (p.kind === "confetti") {
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size, -p.size * 0.45, p.size * 2, p.size * 0.9);
        } else {
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (elapsed < DURATION_MS + 120) {
        rafId = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ctx.clearRect(0, 0, width, height);
    };
  }, [triggerKey]);

  if (triggerKey <= 0) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60]"
    />
  );
}
