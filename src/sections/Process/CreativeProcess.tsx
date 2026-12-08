import React from 'react';
import { CREATIVE_PROCESS } from '../../data/siteData';

export const CreativeProcess: React.FC = () => {
  return (
    <section
      id="process"
      className="relative bg-ivory text-evergreen py-20 md:py-28 px-6 md:px-12 border-t border-evergreen/10 text-left"
      aria-labelledby="process-heading"
    >
      <div className="max-w-7xl mx-auto space-y-14 relative z-10">
        {/* Section Header */}
        <div className="max-w-2xl reveal-on-scroll">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold-readable mb-3 flex items-center gap-2.5">
            <span className="w-5 h-px bg-gold" />
            <span>06 / Creative Process</span>
          </p>
          <h2
            id="process-heading"
            className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-evergreen tracking-tight"
          >
            From Idea to Visual
          </h2>
          <p className="font-body text-sm sm:text-base text-evergreen-muted mt-3">
            A structured five-step workflow guiding every design from initial brief to final delivery.
          </p>
        </div>

        {/* ── Desktop: Horizontal Timeline | Mobile: Vertical Timeline (Thin Gold Connectors) ── */}
        <div className="relative reveal-on-scroll">
          {/* Desktop thin gold horizontal line */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-[22px] left-6 right-6 h-px bg-gold/70"
          />

          {/* Mobile thin gold vertical line */}
          <div
            aria-hidden="true"
            className="md:hidden absolute top-6 bottom-6 left-[21px] w-px bg-gold/70"
          />

          <ol className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-6 relative">
            {CREATIVE_PROCESS.map((step, index) => (
              <li
                key={step.number}
                className="group relative pl-14 md:pl-0 flex flex-col items-start reveal-on-scroll"
                data-delay={String((index % 3) * 100)}
              >
                {/* Evergreen & Gold Step Node Marker */}
                <div className="absolute left-0 top-0 md:static w-11 h-11 rounded-full bg-evergreen border border-gold group-hover:scale-105 flex items-center justify-center mb-0 md:mb-6 transition-transform duration-200 z-10 shadow-evergreen-sm">
                  <span className="font-mono text-xs font-semibold text-gold">
                    {step.number}
                  </span>
                </div>

                {/* Step Typography */}
                <div className="pt-1 md:pt-0">
                  <h3 className="font-heading font-semibold text-lg text-evergreen mb-2">
                    {step.title}
                  </h3>
                  <p className="font-body text-xs sm:text-sm text-evergreen-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
