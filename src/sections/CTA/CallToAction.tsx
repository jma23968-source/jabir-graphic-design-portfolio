import React from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { CTA_DATA } from '../../data/siteData';
import { getPreferredScrollBehavior } from '../../utils/motion';

export const CallToAction: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: getPreferredScrollBehavior(), block: 'start' });
  };

  return (
    <section
      className="relative bg-ivory text-evergreen py-20 md:py-28 px-6 md:px-12 border-t border-evergreen/10 text-left"
      aria-label="Call to Action"
    >
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="relative overflow-hidden rounded-3xl bg-ivory-soft border border-evergreen/15 p-8 sm:p-12 md:p-16 text-center space-y-7 shadow-evergreen-sm reveal-on-scroll">
          {/* Thin Gold Top Accent Line */}
          <div
            aria-hidden="true"
            className="w-16 h-0.5 bg-gold mx-auto"
          />

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold-readable">
            Contact CTA
          </p>

          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-evergreen tracking-tight leading-[1.1] max-w-2xl mx-auto">
            {CTA_DATA.headline}
          </h2>

          <p className="font-body text-base sm:text-lg text-evergreen-muted max-w-xl mx-auto leading-relaxed">
            {CTA_DATA.supportingText}
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => scrollTo('#contact')}
              className="min-h-[46px] px-7 py-3 rounded-full btn-evergreen-primary font-heading font-semibold text-xs tracking-wider uppercase flex items-center gap-2 cursor-pointer"
            >
              <span>{CTA_DATA.primaryCTA}</span>
              <ArrowUpRight size={15} strokeWidth={1.75} className="text-gold" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('#portfolio')}
              className="min-h-[46px] px-7 py-3 rounded-full btn-glass-light font-heading font-medium text-xs tracking-wider uppercase flex items-center gap-2 cursor-pointer"
            >
              <span>{CTA_DATA.secondaryCTA}</span>
              <ArrowDown size={15} strokeWidth={1.75} className="text-gold-readable" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
