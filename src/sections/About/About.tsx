import React from 'react';
import { ArrowUpRight, MapPin, Briefcase, UserCheck, Compass } from 'lucide-react';
import { DESIGNER } from '../../data/siteData';

export const About: React.FC = () => {
  const details = [
    {
      label: 'Full Name',
      value: DESIGNER.fullName,
      icon: <UserCheck size={17} strokeWidth={1.75} />,
    },
    {
      label: 'Location',
      value: DESIGNER.location,
      icon: <MapPin size={17} strokeWidth={1.75} />,
    },
    {
      label: 'Role',
      value: DESIGNER.role,
      icon: <Compass size={17} strokeWidth={1.75} />,
    },
    {
      label: 'Experience',
      value: DESIGNER.experienceShort,
      icon: <Briefcase size={17} strokeWidth={1.75} />,
    },
  ];

  return (
    <section
      id="about"
      className="relative bg-ivory text-evergreen py-20 md:py-28 px-6 md:px-12 border-t border-evergreen/10 text-left overflow-hidden"
      aria-labelledby="about-heading"
    >
      {/* Subtle Organic Background Accent */}
      <div
        aria-hidden="true"
        className="organic-shape organic-shape-soft-light"
        style={{ width: '42vw', height: '42vw', top: '-12%', right: '-10%' }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Editorial Section Header */}
        <div className="max-w-3xl mb-14 reveal-on-scroll">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold-readable mb-3 flex items-center gap-2.5">
            <span className="w-5 h-px bg-gold" />
            <span>01 / {DESIGNER.aboutSectionTitle}</span>
          </p>
          <h2
            id="about-heading"
            className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-evergreen tracking-tight leading-[1.12]"
          >
            {DESIGNER.aboutHeading}
          </h2>
        </div>

        {/* Asymmetrical Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Biography Statement (7 cols) */}
          <div className="lg:col-span-7 space-y-8 reveal-on-scroll">
            <blockquote className="pl-6 border-l-2 border-gold text-lg sm:text-xl md:text-2xl text-evergreen leading-relaxed font-heading font-medium">
              &ldquo;{DESIGNER.bio}&rdquo;
            </blockquote>

            <div className="space-y-4 text-sm sm:text-base text-evergreen-muted leading-relaxed max-w-2xl">
              <p>
                {DESIGNER.positioning} Every layout is approached with attention to visual hierarchy, readable typography, balanced spacing, and intentional contrast.
              </p>
            </div>

            {/* Clean Verified Profile Links */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              {[
                { label: 'Behance Portfolio', href: DESIGNER.behance },
                { label: 'LinkedIn', href: DESIGNER.linkedin },
                { label: 'Facebook', href: DESIGNER.facebook },
              ].map((profile) => (
                <a
                  key={profile.label}
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full btn-glass-light text-xs font-medium text-evergreen"
                >
                  <span>{profile.label}</span>
                  <ArrowUpRight size={13} strokeWidth={1.75} className="text-gold-readable" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Hairline Editorial Specification Ledger (5 cols) */}
          <div
            className="lg:col-span-5 reveal-on-scroll divide-y divide-evergreen/12 border-y border-evergreen/15"
            data-delay="200"
          >
            {details.map((item) => (
              <div
                key={item.label}
                className="group py-5 flex items-start gap-4 transition-colors duration-200"
              >
                <div className="w-10 h-10 rounded-xl icon-glass-light flex items-center justify-center shrink-0">
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-evergreen-muted">
                    {item.label}
                  </span>
                  <p className="font-heading font-semibold text-base text-evergreen mt-1">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
