import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  alphaDir: number;
  isGold: boolean;
}

/**
 * DustCanvas — Minimal distant atmospheric dust motes over dark evergreen sections.
 * Very low count and low opacity so the nighttime mood stays calm and unobtrusive.
 */
export const DustCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: Particle[] = [];
    let animId = 0;
    const palette = getComputedStyle(document.documentElement);
    const ivoryRgb = palette.getPropertyValue('--brand-ivory').trim();
    const goldRgb = palette.getPropertyValue('--brand-gold').trim();

    const getParticleCount = () => (window.innerWidth < 768 ? 9 : 18);

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const spawnParticle = (): Particle => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.14,
      vy: (Math.random() - 0.5) * 0.1 - 0.03,
      radius: Math.random() * 1.1 + 0.45,
      alpha: Math.random() * 0.14 + 0.04,
      alphaDir: Math.random() > 0.5 ? 1 : -1,
      isGold: Math.random() > 0.65,
    });

    const init = () => {
      resize();
      particles = Array.from({ length: getParticleCount() }, spawnParticle);
    };

    const draw = () => {
      animId = 0;
      if (document.visibilityState === 'hidden') return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        p.alpha += p.alphaDir * 0.0012;
        if (p.alpha >= 0.18) p.alphaDir = -1;
        if (p.alpha <= 0.03) p.alphaDir = 1;

        if (p.x < -4) p.x = canvas.width + 4;
        if (p.x > canvas.width + 4) p.x = -4;
        if (p.y < -4) p.y = canvas.height + 4;
        if (p.y > canvas.height + 4) p.y = -4;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.isGold
          ? `rgb(${goldRgb} / ${p.alpha})`
          : `rgb(${ivoryRgb} / ${p.alpha})`;
        ctx.fill();
      }

      scheduleFrame();
    };

    const scheduleFrame = () => {
      if (!animId && document.visibilityState === 'visible') {
        animId = requestAnimationFrame(draw);
      }
    };

    init();
    scheduleFrame();

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        if (animId) cancelAnimationFrame(animId);
        animId = 0;
      } else {
        scheduleFrame();
      }
    };

    const handleResize = () => {
      resize();
      const target = getParticleCount();
      if (particles.length !== target) {
        particles = Array.from({ length: target }, spawnParticle);
      }
    };

    window.addEventListener('resize', handleResize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[1] opacity-70"
    />
  );
};
