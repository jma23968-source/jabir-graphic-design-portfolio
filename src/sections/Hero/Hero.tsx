import React, { useEffect, useRef } from 'react';
import { ArrowDown, Mail, MapPin } from 'lucide-react';
import { DESIGNER } from '../../data/siteData';
import { useTilt3D } from '../../hooks/useTilt3D';
import { BrandMonogram } from '../../components/common/BrandMonogram';
import { BangladeshHistoryPanorama } from '../../components/background/BangladeshHistoryPanorama';
import { getPreferredScrollBehavior } from '../../utils/motion';

export const Hero: React.FC = () => {
  const tiltRef = useTilt3D<HTMLDivElement>(6);
  const parallaxFrameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let rafId = 0;
    const updateParallax = () => {
      rafId = 0;
      const el = parallaxFrameRef.current;
      if (!el) return;
      const offset = Math.min(window.scrollY * 0.05, 24);
      el.style.transform = `translate3d(12px, ${(12 + offset).toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateParallax);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: getPreferredScrollBehavior(), block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative bg-evergreen/88 text-ivory pt-32 pb-20 md:pt-44 md:pb-32 px-6 md:px-12 overflow-hidden"
      aria-label="Hero Overview"
    >
      {/* Color-tuned heritage illustration, displayed as a soft responsive watermark. */}
      <BangladeshHistoryPanorama />

      {/* Subtle Architectural Gold Hairline Accent */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-28 right-12 w-px h-32 bg-gradient-to-b from-gold/50 to-transparent pointer-events-none"
      />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* ── Left Column: Editorial Typography & Brand Intro (7 cols) ── */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            {/* Eyebrow */}
            <div className="reveal-on-scroll is-visible inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-evergreen-card w-fit mb-7">
              <span
                className="w-2 h-2 rounded-full bg-gold"
                style={{ animation: 'pulse-dot 3.8s ease-in-out infinite' }}
              />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ivory/90">
                {DESIGNER.eyebrow}
              </span>
            </div>

            {/* Oversized Editorial Headline (Warm Ivory + Gold Accent Highlight) */}
            <h1 className="reveal-on-scroll is-visible font-heading font-bold text-4xl sm:text-5xl md:text-[clamp(44px,5.1vw,52px)] lg:text-[clamp(48px,4vw,60px)] tracking-tight leading-[1.08] mb-6 text-ivory">
              Designing Visuals That{' '}
              <span className="text-gold">Make Ideas Stand Out.</span>
            </h1>

            {/* Identity Lockup Bar */}
            <div
              className="reveal-on-scroll is-visible flex flex-wrap items-center gap-x-4 gap-y-2 py-4 mb-6 border-y border-gold/28"
              data-delay="100"
            >
              <span className="font-heading font-semibold text-sm sm:text-base tracking-wide text-ivory">
                {DESIGNER.fullName}
              </span>
              <span className="text-gold">—</span>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-gold">
                {DESIGNER.role}
              </span>
            </div>

            {/* Description & Experience */}
            <p
              className="reveal-on-scroll is-visible font-body text-base sm:text-lg text-ivory/82 leading-relaxed max-w-xl mb-5"
              data-delay="100"
            >
              {DESIGNER.heroDescription}
            </p>

            <p
              className="reveal-on-scroll is-visible font-mono text-xs uppercase tracking-[0.14em] text-ivory/70 mb-9 flex items-center gap-2.5"
              data-delay="200"
            >
              <span className="w-4 h-px bg-gold" />
              <span>{DESIGNER.heroExperienceLabel}</span>
            </p>

            {/* Primary & Secondary CTAs */}
            <div
              className="reveal-on-scroll is-visible flex flex-wrap items-center gap-4"
              data-delay="200"
            >
              <button
                type="button"
                onClick={() => scrollTo('#portfolio')}
                className="min-h-[46px] px-7 py-3 rounded-full btn-ivory-primary font-heading font-semibold text-xs tracking-wider uppercase flex items-center gap-2.5 cursor-pointer"
              >
                <span>{DESIGNER.primaryCTA}</span>
                <ArrowDown size={15} strokeWidth={1.75} />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('#contact')}
                className="min-h-[46px] px-7 py-3 rounded-full btn-glass-dark font-heading font-medium text-xs tracking-wider uppercase flex items-center gap-2 cursor-pointer"
              >
                <span>{DESIGNER.secondaryCTA}</span>
                <Mail size={15} strokeWidth={1.75} className="text-gold" />
              </button>
            </div>
          </div>

          {/* ── Right Column: Editorial Portrait Frame (5 cols) ── */}
          <div
            className="lg:col-span-5 flex justify-center lg:justify-end items-center reveal-on-scroll is-visible"
            data-delay="200"
          >
            <div ref={tiltRef} className="tilt-3d-wrapper hero-portrait-stage relative w-full max-w-[380px]">
              <div className="hero-portrait-aura" aria-hidden="true" />
              {/* Parallax Gold-Bordered Depth Frame */}
              <div
                ref={parallaxFrameRef}
                aria-hidden="true"
                className="hidden sm:block absolute -inset-3 z-[1] translate-x-3 translate-y-3 rounded-3xl border border-gold/30 bg-evergreen-deep/60 pointer-events-none will-change-transform"
              />

              {/* Main Specimen Frame */}
              <div className="tilt-3d-card relative z-[2] rounded-2xl overflow-hidden glass-evergreen p-2.5 border border-ivory/16">
                <div className="specular-glare rounded-2xl" />

                {/* Sharp Unblurred Authentic Portrait */}
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-evergreen-deep">
                  <img
                    src="./images/jabir-portrait.jpg"
                    alt="Black-and-white portrait of Jabir Mahmud Kawsar wearing sunglasses and a dark hoodie"
                    className="w-full h-full object-cover object-[center_38%] max-sm:object-[center_40%]"
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                  />

                  <div className="absolute top-3.5 right-3.5 rounded-lg bg-evergreen/85 backdrop-blur-sm px-2 py-1">
                    <BrandMonogram size="sm" />
                  </div>

                  {/* Minimal Identity Glass Overlay */}
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 glass-evergreen rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2 border border-gold/30">
                    <div className="min-w-0">
                      <span className="block font-heading font-semibold text-xs text-ivory truncate">
                        {DESIGNER.fullName}
                      </span>
                      <span className="flex items-center gap-1 text-[11px] text-ivory/78 mt-0.5">
                        <MapPin size={11} strokeWidth={1.75} className="text-gold shrink-0 translate-y-[2px]" />
                        <span className="truncate">{DESIGNER.location}</span>
                      </span>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md bg-evergreen-deep text-gold border border-gold/40 shrink-0">
                      {DESIGNER.role}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
