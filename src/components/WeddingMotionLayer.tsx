"use client";

import { useEffect, useRef } from "react";

type ParticleKind = "rose" | "marigold" | "dust" | "bokeh";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  life: number;
  maxLife: number;
  alpha: number;
  swayPhase: number;
  swaySpeed: number;
  kind: ParticleKind;
  color: string;
}

const MAX_ACTIVE_PARTICLES = 35;
const ROSE_COLORS = ["#7A1624", "#58111A", "#9B2335", "#B5384B"];
const MARIGOLD_COLORS = ["#F3C65F", "#E6A92E", "#D98A1B", "#C89B3C"];
const DUST_COLORS = ["#F3C65F", "#FFF0B8", "#C89B3C"];

function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * Lightweight 60fps global motion layer rendered on a single pointer-events:none
 * canvas. Responds to mouse movement, touch start/drag, renders slow ambient
 * falling rose petals and golden bokeh, enforces a strict 35-particle cap, and
 * honors prefers-reduced-motion.
 */
export function WeddingMotionLayer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let lastSpawnAt = 0;
    let ambientTimer = 0;
    let isDisposed = false;

    const particles: Particle[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const enforceCap = () => {
      while (particles.length >= MAX_ACTIVE_PARTICLES) {
        particles.shift();
      }
    };

    const spawnInteractive = (x: number, y: number, burstCount: number) => {
      for (let i = 0; i < burstCount; i++) {
        enforceCap();
        const roll = Math.random();
        const kind: ParticleKind = roll < 0.42 ? "rose" : roll < 0.72 ? "marigold" : "dust";

        particles.push({
          x: x + randomBetween(-14, 14),
          y: y + randomBetween(-10, 10),
          vx: randomBetween(-0.65, 0.65),
          vy: kind === "dust" ? randomBetween(-0.9, -0.25) : randomBetween(0.35, 1.15),
          size:
            kind === "rose"
              ? randomBetween(6, 10)
              : kind === "marigold"
                ? randomBetween(5, 8.5)
                : randomBetween(1.6, 3.2),
          rotation: randomBetween(0, Math.PI * 2),
          vRot: randomBetween(-0.045, 0.045),
          life: 0,
          maxLife: kind === "dust" ? randomBetween(55, 95) : randomBetween(105, 165),
          alpha: kind === "dust" ? 0.9 : 0.85,
          swayPhase: randomBetween(0, Math.PI * 2),
          swaySpeed: randomBetween(0.02, 0.045),
          kind,
          color:
            kind === "rose"
              ? pick(ROSE_COLORS)
              : kind === "marigold"
                ? pick(MARIGOLD_COLORS)
                : pick(DUST_COLORS),
        });
      }
    };

    const spawnAmbient = (initialY?: number) => {
      enforceCap();
      const isBokeh = Math.random() < 0.38;
      particles.push({
        x: randomBetween(0, width),
        y: initialY ?? (isBokeh ? randomBetween(0, height * 0.85) : -18),
        vx: randomBetween(-0.18, 0.18),
        vy: isBokeh ? randomBetween(-0.12, 0.08) : randomBetween(0.28, 0.62),
        size: isBokeh ? randomBetween(18, 38) : randomBetween(6, 10),
        rotation: randomBetween(0, Math.PI * 2),
        vRot: randomBetween(-0.015, 0.015),
        life: 0,
        maxLife: isBokeh ? randomBetween(240, 380) : randomBetween(360, 520),
        alpha: isBokeh ? 0.14 : 0.62,
        swayPhase: randomBetween(0, Math.PI * 2),
        swaySpeed: randomBetween(0.008, 0.02),
        kind: isBokeh ? "bokeh" : "rose",
        color: isBokeh ? "#F3C65F" : pick(ROSE_COLORS),
      });
    };

    const drawParticle = (p: Particle, opacity: number) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = Math.max(0, opacity);

      if (p.kind === "bokeh") {
        const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size);
        grad.addColorStop(0, "rgba(243, 198, 95, 0.9)");
        grad.addColorStop(0.55, "rgba(200, 155, 60, 0.32)");
        grad.addColorStop(1, "rgba(243, 198, 95, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === "dust") {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === "marigold") {
        // Layered marigold floret rosette
        ctx.fillStyle = p.color;
        for (let i = 0; i < 6; i++) {
          ctx.rotate(Math.PI / 3);
          ctx.beginPath();
          ctx.ellipse(p.size * 0.45, 0, p.size * 0.48, p.size * 0.28, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = "#FAF6EE";
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.22, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Curved rose petal silhouette
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(p.size * 0.95, -p.size * 0.65, p.size * 0.9, p.size * 0.75, 0, p.size);
        ctx.bezierCurveTo(
          -p.size * 0.9,
          p.size * 0.75,
          -p.size * 0.95,
          -p.size * 0.65,
          0,
          -p.size
        );
        ctx.fill();
      }

      ctx.restore();
    };

    const tick = () => {
      if (isDisposed) return;

      ctx.clearRect(0, 0, width, height);

      ambientTimer += 1;
      if (ambientTimer >= 36 && particles.length < 14) {
        ambientTimer = 0;
        spawnAmbient();
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += 1;
        p.swayPhase += p.swaySpeed;
        p.x += p.vx + Math.sin(p.swayPhase) * (p.kind === "bokeh" ? 0.14 : 0.38);
        p.y += p.vy;
        p.rotation += p.vRot;

        const progress = p.life / p.maxLife;
        const fadeIn = Math.min(1, p.life / 18);
        const fadeOut = progress > 0.72 ? Math.max(0, 1 - (progress - 0.72) / 0.28) : 1;

        drawParticle(p, p.alpha * fadeIn * fadeOut);

        if (p.life >= p.maxLife || p.y > height + 40 || p.y < -50) {
          particles.splice(i, 1);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const handleMouseMove = (event: MouseEvent) => {
      const now = performance.now();
      if (now - lastSpawnAt < 75) return;
      lastSpawnAt = now;
      spawnInteractive(event.clientX, event.clientY, 1);
    };

    const handleTouchStart = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch) return;
      lastSpawnAt = performance.now();
      spawnInteractive(touch.clientX, touch.clientY, 3);
    };

    const handleTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch) return;
      const now = performance.now();
      if (now - lastSpawnAt < 70) return;
      lastSpawnAt = now;
      spawnInteractive(touch.clientX, touch.clientY, 1);
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        isDisposed = true;
        window.cancelAnimationFrame(rafId);
        ctx.clearRect(0, 0, width, height);
      }
    };

    resize();
    // Seed a light ambient layer (well below 35-particle cap)
    for (let i = 0; i < 10; i++) {
      spawnAmbient(randomBetween(0, height * 0.9));
    }

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    motionQuery.addEventListener("change", handleMotionChange);

    rafId = window.requestAnimationFrame(tick);

    return () => {
      isDisposed = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 h-full w-full"
    />
  );
}
