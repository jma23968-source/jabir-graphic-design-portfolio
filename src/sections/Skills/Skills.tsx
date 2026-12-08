import React from 'react';
import {
  Layout,
  PenTool,
  Share2,
  Image,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import {
  PRIMARY_SKILLS,
  SKILL_GROUPS,
  SOFTWARE_PROFICIENCY,
} from '../../data/siteData';
import { SkillGroup } from '../../types';
import { BangladeshWatermark } from '../../components/background/BangladeshWatermark';

export const Skills: React.FC = () => {
  const getGroupIcon = (iconName: SkillGroup['iconName']) => {
    switch (iconName) {
      case 'Layout':
        return <Layout size={19} strokeWidth={1.75} />;
      case 'PenTool':
        return <PenTool size={19} strokeWidth={1.75} />;
      case 'Share2':
        return <Share2 size={19} strokeWidth={1.75} />;
      case 'Image':
        return <Image size={19} strokeWidth={1.75} />;
    }
  };

  const getPrimaryIcon = (
    iconName: 'Layout' | 'Image' | 'PenTool' | 'Share2' | 'Sparkles'
  ) => {
    switch (iconName) {
      case 'Layout':
        return <Layout size={18} strokeWidth={1.75} />;
      case 'Image':
        return <Image size={18} strokeWidth={1.75} />;
      case 'PenTool':
        return <PenTool size={18} strokeWidth={1.75} />;
      case 'Share2':
        return <Share2 size={18} strokeWidth={1.75} />;
      case 'Sparkles':
        return <Sparkles size={18} strokeWidth={1.75} />;
    }
  };

  return (
    <section
      id="skills"
      className="relative bg-evergreen/94 text-ivory py-20 md:py-28 px-6 md:px-12 border-t border-gold/20 text-left overflow-hidden"
      aria-labelledby="skills-heading"
    >
      <BangladeshWatermark variant="ambient" />
      <div className="max-w-7xl mx-auto space-y-14 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 reveal-on-scroll">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold mb-3 flex items-center gap-2.5">
              <span className="w-5 h-px bg-gold" />
              <span>02 / Skills &amp; Expertise</span>
            </p>
            <h2
              id="skills-heading"
              className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-ivory tracking-tight"
            >
              Core Capabilities &amp; Tools
            </h2>
          </div>
          <p className="font-body text-sm sm:text-base text-ivory/76 max-w-md">
            Practical graphic design skills and software proficiency developed through coursework and two years of personal practice.
          </p>
        </div>

        {/* ── Zone 1: Core 5 Skills Editorial List ── */}
        <div className="border-t border-ivory/14 reveal-on-scroll">
          {PRIMARY_SKILLS.map((skill) => (
            <div
              key={skill.number}
              className="group py-5 border-b border-ivory/10 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center hover:bg-ivory/4 px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-xl transition-colors duration-200"
            >
              <div className="md:col-span-5 flex items-center gap-4">
                <span className="font-mono text-xs text-gold w-6 shrink-0">
                  {skill.number}
                </span>
                <div className="w-10 h-10 rounded-xl icon-glass-dark flex items-center justify-center shrink-0">
                  {getPrimaryIcon(skill.iconName)}
                </div>
                <h3 className="font-heading font-semibold text-base sm:text-lg text-ivory">
                  {skill.name}
                </h3>
              </div>
              <p className="md:col-span-7 text-xs sm:text-sm text-ivory/78 pl-10 md:pl-0 leading-relaxed">
                {skill.summary}
              </p>
            </div>
          ))}
        </div>

        {/* ── Zone 2: Software Proficiency Strip (Self-reported levels) ── */}
        <div className="glass-evergreen-card rounded-2xl p-6 md:p-8 reveal-on-scroll">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-6 border-b border-ivory/12">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-gold">
              Self-Reported Software Proficiency
            </span>
            <span className="text-xs text-ivory/70">
              Primary design toolset
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {SOFTWARE_PROFICIENCY.map((software) => {
              const isAdvanced = software.level === 'Advanced';
              return (
                <div
                  key={software.name}
                  className="group flex flex-col justify-between gap-3 md:border-r md:last:border-r-0 border-ivory/12 md:pr-6 last:pr-0"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-heading font-semibold text-lg text-ivory group-hover:text-gold transition-colors">
                      {software.name}
                    </h3>
                    <span
                      className={`font-mono text-[11px] px-2.5 py-1 rounded-full border ${
                        isAdvanced
                          ? 'bg-gold/15 text-gold border-gold/50'
                          : 'bg-ivory/6 text-ivory/85 border-ivory/18'
                      }`}
                    >
                      {software.level}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-ivory/75 leading-relaxed">
                    {software.focus}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Zone 3: Hairline 2x2 Discipline Matrix ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-ivory/14">
          {SKILL_GROUPS.map((group, index) => (
            <div
              key={group.groupName}
              className={`group py-8 ${
                index % 2 === 0 ? 'md:pr-10 md:border-r' : 'md:pl-10'
              } border-b border-ivory/14 reveal-on-scroll`}
              data-delay={String((index % 2) * 100)}
            >
              <div className="flex items-center gap-4 mb-5">
                <div className="w-11 h-11 rounded-xl icon-glass-dark flex items-center justify-center shrink-0">
                  {getGroupIcon(group.iconName)}
                </div>
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold block">
                    {group.groupName}
                  </span>
                  <h3 className="font-heading font-semibold text-lg text-ivory mt-0.5">
                    {group.tagline}
                  </h3>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-evergreen-deep/80 text-xs sm:text-sm text-ivory border border-ivory/12 group-hover:border-gold/40 transition-colors"
                  >
                    <CheckCircle2
                      size={14}
                      strokeWidth={1.75}
                      className="text-gold shrink-0"
                    />
                    <span>{skill}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
