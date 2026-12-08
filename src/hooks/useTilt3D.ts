import { useEffect, useRef } from 'react';

/**
 * useTilt3D — Subtle spring-physics 3D tilt for desktop pointers.
 * Skipped on touch-only / narrow viewports and prefers-reduced-motion.
 */
export function useTilt3D<T extends HTMLElement>(maxTilt: number = 8) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const wrapper = ref.current;
    if (!wrapper) return;

    const card = wrapper.querySelector<HTMLElement>('.tilt-3d-card');
    if (!card) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let velX = 0;
    let velY = 0;
    let rafId = 0;
    let active = false;

    const STIFFNESS = 0.12;
    const DAMPING = 0.8;

    const animate = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;

      velX = velX * DAMPING + dx * STIFFNESS;
      velY = velY * DAMPING + dy * STIFFNESS;

      currentX += velX;
      currentY += velY;

      card.style.transform = `rotateY(${currentX.toFixed(2)}deg) rotateX(${(-currentY).toFixed(2)}deg)`;

      if (
        active ||
        Math.abs(dx) > 0.02 ||
        Math.abs(dy) > 0.02 ||
        Math.abs(velX) > 0.02 ||
        Math.abs(velY) > 0.02
      ) {
        rafId = requestAnimationFrame(animate);
      } else {
        card.style.transform = 'rotateY(0deg) rotateX(0deg)';
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!rafId) rafId = requestAnimationFrame(animate);
    };

    const onMouseMove = (e: MouseEvent) => {
      active = true;
      const rect = wrapper.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = (e.clientX - cx) / (rect.width / 2);
      const ny = (e.clientY - cy) / (rect.height / 2);

      targetX = nx * maxTilt;
      targetY = ny * maxTilt;

      const mx = (((e.clientX - rect.left) / rect.width) * 100).toFixed(1);
      const my = (((e.clientY - rect.top) / rect.height) * 100).toFixed(1);
      card.style.setProperty('--mouse-x', `${mx}%`);
      card.style.setProperty('--mouse-y', `${my}%`);
      startLoop();
    };

    const onMouseLeave = () => {
      active = false;
      targetX = 0;
      targetY = 0;
      startLoop();
    };

    wrapper.addEventListener('mousemove', onMouseMove);
    wrapper.addEventListener('mouseleave', onMouseLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      wrapper.removeEventListener('mousemove', onMouseMove);
      wrapper.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [maxTilt]);

  return ref;
}
