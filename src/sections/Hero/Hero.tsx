import React, { useEffect, useRef } from 'react';
import { ArrowDown, MapPin } from 'lucide-react';
import { DESIGNER } from '../../data/siteData';
import { useTilt3D } from '../../hooks/useTilt3D';
import { BrandMonogram } from '../../components/common/BrandMonogram';
import { BangladeshHistoryPanorama } from '../../components/background/BangladeshHistoryPanorama';
import { HeroToolOrbit } from './HeroToolOrbit';

export const Hero: React.FC = () => {
  const tiltRef = useTilt3D<HTMLDivElement>(4);
  const parallaxFrameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let rafId = 0;
    const updateParallax = () => {
      rafId = 0;
      const element = parallaxFrameRef.current;
      if (!element) return;
      const offset = Math.min(window.scrollY * 0.025, 16);
      element.style.transform = `translate3d(0, ${(6 + offset).toFixed(1)}px, 0)`;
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

  return (
    <section
      id="home"
      className="hero-cinematic relative isolate overflow-hidden text-ivory px-6 md:px-12"
      aria-labelledby="hero-title"
    >
      <div className="hero-architecture" aria-hidden="true">
        <div className="hero-corridor-plane hero-corridor-plane--left" />
        <div className="hero-corridor-plane hero-corridor-plane--right" />
        <div className="hero-corridor-floor" />
        <div className="hero-corridor-light" />
        <div className="hero-environment-type">GRAPHIC DESIGNER</div>
        <p className="hero-environment-caption">
          CREATIVITY <span>·</span> DESIGN <span>·</span> VISUAL STORYTELLING
        </p>
      </div>

      <BangladeshHistoryPanorama />
      <div className="hero-stage-glow" aria-hidden="true" />

      <div className="hero-content-shell">
        <div className="hero-layout">
          <div className="hero-copy">
            <div className="hero-kicker">
              <span className="hero-kicker-mark" aria-hidden="true" />
              <span>{DESIGNER.eyebrow}</span>
            </div>

            <p className="hero-section-index">01 <span>/</span> THE DESIGNER</p>

            <h1 id="hero-title" className="hero-title">
              Designing Visuals That{' '}
              <span>Make Ideas Stand Out.</span>
            </h1>

            <div className="hero-identity-lockup">
              <span className="hero-identity-name">{DESIGNER.fullName}</span>
              <span className="hero-identity-separator" aria-hidden="true">—</span>
              <span className="hero-identity-role">{DESIGNER.role}</span>
            </div>

            <p className="hero-description">{DESIGNER.heroDescription}</p>

            <p className="hero-experience">
              <span aria-hidden="true" />
              <span>2 YEARS OF GRAPHIC DESIGN LEARNING &amp; PERSONAL PRACTICE</span>
            </p>

            <div className="hero-actions">
              <a className="hero-action hero-action--primary" href="#portfolio">
                <span>{DESIGNER.primaryCTA}</span>
                <ArrowDown size={15} strokeWidth={1.8} aria-hidden="true" />
              </a>
              <a className="hero-action hero-action--secondary" href="#contact">
                <span>{DESIGNER.secondaryCTA}</span>
                <span className="hero-action-arrow" aria-hidden="true">↗</span>
              </a>
            </div>

            <p className="hero-scroll-cue" aria-hidden="true">
              <span>SCROLL TO EXPLORE</span>
              <span className="hero-scroll-line" />
            </p>
          </div>

          <div className="hero-visual-rail">
            <div className="hero-visual-labels" aria-hidden="true">
              <span>PORTRAIT / 01</span>
              <span>JM — VISUAL DESIGN</span>
            </div>

            <div ref={tiltRef} className="hero-portrait-stage">
              <div ref={parallaxFrameRef} className="hero-portrait-depth-plate" aria-hidden="true" />
              <div className="hero-portrait-ring hero-portrait-ring--outer" aria-hidden="true" />
              <div className="hero-portrait-ring hero-portrait-ring--inner" aria-hidden="true" />

              <figure className="tilt-3d-wrapper hero-portrait-wrap">
                <div className="tilt-3d-card hero-portrait-card">
                  <img
                    src="./images/jabir-portrait.jpg"
                    alt="Jabir Mahmud Kawsar, graphic designer"
                    className="hero-portrait-image"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    width="764"
                    height="953"
                  />
                  <div className="hero-portrait-edge-light" aria-hidden="true" />
                  <div className="hero-portrait-monogram">
                    <BrandMonogram size="sm" />
                  </div>
                  <figcaption className="hero-portrait-caption">
                    <div className="hero-portrait-caption-copy">
                      <strong>{DESIGNER.fullName}</strong>
                      <span><MapPin size={11} aria-hidden="true" /> {DESIGNER.location}</span>
                    </div>
                    <span className="hero-portrait-role">{DESIGNER.role}</span>
                  </figcaption>
                </div>
              </figure>

              <HeroToolOrbit />
              <span className="hero-stage-crosshair hero-stage-crosshair--top" aria-hidden="true" />
              <span className="hero-stage-crosshair hero-stage-crosshair--bottom" aria-hidden="true" />
            </div>

            <div className="hero-visual-footnote" aria-hidden="true">
              <span>INDEPENDENT GRAPHIC DESIGNER</span>
              <span className="hero-visual-footnote-rule" />
              <span>COMILLA, BANGLADESH</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
