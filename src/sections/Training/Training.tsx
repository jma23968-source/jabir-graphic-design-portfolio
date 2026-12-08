import React from 'react';
import { GraduationCap, BookOpen, Compass, FileBadge } from 'lucide-react';
import { TRAINING_DATA, DESIGNER } from '../../data/siteData';
import { BangladeshWatermark } from '../../components/background/BangladeshWatermark';

export const Training: React.FC = () => {
  const explorationTypes = [
    {
      label: 'Personal Practice',
      detail:
        'Independent design pieces created to sharpen layout rhythm, typography hierarchy, and product presentation.',
    },
    {
      label: 'Learning Exercises',
      detail:
        'Focused technical studies exploring Photoshop retouching, color balance, and Illustrator vector geometry.',
    },
    {
      label: 'Design Explorations',
      detail:
        'Self-initiated visual concepts published on Behance—explicitly labeled as creative explorations rather than paid client engagements.',
    },
  ];

  return (
    <section
      id="training"
      className="relative bg-evergreen/94 text-ivory py-20 md:py-28 px-6 md:px-12 border-t border-gold/20 text-left overflow-hidden"
      aria-labelledby="training-heading"
    >
      <BangladeshWatermark variant="ambient" />
      <div className="max-w-7xl mx-auto space-y-14 relative z-10">
        {/* Section Header */}
        <div className="max-w-2xl reveal-on-scroll">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold mb-3 flex items-center gap-2.5">
            <span className="w-5 h-px bg-gold" />
            <span>07 / Education &amp; Training</span>
          </p>
          <h2
            id="training-heading"
            className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-ivory tracking-tight"
          >
            Education &amp; Training
          </h2>
          <p className="font-body text-sm sm:text-base text-ivory/76 mt-3">
            Verified training background paired with transparent practice work and skill development.
          </p>
        </div>

        {/* Asymmetrical Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Verified Training & Learning (6 cols) */}
          <div className="lg:col-span-6 glass-evergreen-card rounded-2xl p-6 sm:p-8 space-y-6 reveal-on-scroll">
            <div className="flex items-start gap-4 pb-6 border-b border-ivory/12">
              <div className="w-11 h-11 rounded-xl icon-glass-dark flex items-center justify-center shrink-0">
                <GraduationCap size={20} strokeWidth={1.75} />
              </div>
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-gold block">
                  Formal Training
                </span>
                <h3 className="font-heading font-bold text-xl text-ivory mt-0.5">
                  {TRAINING_DATA.title}
                </h3>
                <p className="text-sm text-ivory/80 mt-1">
                  {TRAINING_DATA.institution}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs px-3 py-1 rounded-full bg-evergreen-deep text-gold border border-gold/45">
                  {TRAINING_DATA.batch}
                </span>
                <span className="font-mono text-xs px-3 py-1 rounded-full bg-ivory/8 text-ivory/85 border border-ivory/14">
                  {DESIGNER.location}
                </span>
              </div>

              <p className="text-sm text-ivory/78 leading-relaxed">
                {TRAINING_DATA.description}
              </p>

              <div className="pt-3 border-t border-ivory/12 flex items-start gap-3">
                <BookOpen size={16} strokeWidth={1.75} className="text-gold mt-0.5 shrink-0" />
                <p className="text-xs sm:text-sm text-ivory font-medium">
                  {TRAINING_DATA.experienceNote}
                </p>
              </div>

              {/* Honest Certificate Slot */}
              <div className="p-4 rounded-xl bg-evergreen-deep/75 border border-dashed border-gold/35 flex items-start gap-3">
                <FileBadge size={16} strokeWidth={1.75} className="text-gold mt-0.5 shrink-0" />
                <p className="text-xs text-ivory/70 leading-relaxed">
                  {TRAINING_DATA.certificatePlaceholderNote}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Practice vs Client Clarity (6 cols) */}
          <div className="lg:col-span-6 space-y-6 reveal-on-scroll" data-delay="200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl icon-glass-dark flex items-center justify-center">
                <Compass size={18} strokeWidth={1.75} />
              </div>
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-gold block">
                  Design Explorations
                </span>
                <h3 className="font-heading font-semibold text-xl text-ivory">
                  Honest Scope &amp; Practice Work
                </h3>
              </div>
            </div>

            <div className="divide-y divide-ivory/12 border-y border-ivory/12">
              {explorationTypes.map((item) => (
                <div key={item.label} className="py-5 space-y-1.5">
                  <h4 className="font-heading font-semibold text-base text-ivory flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                    <span>{item.label}</span>
                  </h4>
                  <p className="text-xs sm:text-sm text-ivory/76 leading-relaxed pl-4">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
