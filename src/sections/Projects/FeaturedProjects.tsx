import React from 'react';
import { ArrowUpRight, Layers, Sparkles } from 'lucide-react';
import { BEHANCE_PROJECTS } from '../../data/behanceProjects';
import { BehanceProject } from '../../types';
import { isSafeUrl } from '../../utils/security';

interface FeaturedProjectsProps {
  onSelectProject: (project: BehanceProject, triggerEl?: HTMLElement | null) => void;
}

export const FeaturedProjects: React.FC<FeaturedProjectsProps> = ({
  onSelectProject,
}) => {
  const featured = BEHANCE_PROJECTS.filter((project) => project.featured);

  if (featured.length === 0) return null;

  return (
    <section
      id="featured"
      className="relative bg-ivory text-evergreen py-20 md:py-28 px-6 md:px-12 border-t border-evergreen/10 text-left"
      aria-labelledby="featured-heading"
    >
      <div className="max-w-7xl mx-auto space-y-14 relative z-10">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 reveal-on-scroll">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold-readable mb-3 flex items-center gap-2.5">
              <span className="w-5 h-px bg-gold" />
              <span>03 / Featured Projects</span>
            </p>
            <h2
              id="featured-heading"
              className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-evergreen tracking-tight"
            >
              Spotlight Visual Studies
            </h2>
          </div>
          <p className="font-body text-sm sm:text-base text-evergreen-muted max-w-md">
            Selected larger-format design explorations from Behance highlighting composition, typography, and visual hierarchy.
          </p>
        </div>

        {/* Asymmetrical Editorial Case Splits — Unobstructed Artwork */}
        <div className="space-y-14 md:space-y-20">
          {featured.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            const safeBehance = isSafeUrl(project.behanceUrl)
              ? project.behanceUrl
              : '#';

            return (
              <article
                key={project.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center reveal-on-scroll"
              >
                {/* Sharp Unblurred, Untinted Artwork Frame */}
                <div
                  className={`lg:col-span-7 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <button
                    type="button"
                    onClick={(e) => onSelectProject(project, e.currentTarget)}
                    className="group relative block w-full rounded-2xl overflow-hidden bg-white border border-evergreen/15 p-2 shadow-evergreen-sm hover:border-gold hover:shadow-evergreen-md text-left cursor-pointer transition-all duration-300"
                    aria-label={`Inspect featured project ${project.title}`}
                  >
                    <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-ivory-soft">
                      {project.coverImage ? (
                        <picture className="block h-full w-full">
                          {project.coverImageSrcSet && (
                            <source
                              type="image/webp"
                              srcSet={project.coverImageSrcSet}
                              sizes="(min-width: 1280px) calc((min(80rem, 100vw - 6rem) + 3rem) * 7 / 12 - 3rem), (min-width: 1024px) calc((100vw - 6rem + 3rem) * 7 / 12 - 3rem), calc(100vw - 3rem)"
                            />
                          )}
                          <img
                            src={project.coverImage}
                            alt={`${project.title} — Featured Graphic Design`}
                            loading="lazy"
                            decoding="async"
                            sizes="(min-width: 1280px) calc((min(80rem, 100vw - 6rem) + 3rem) * 7 / 12 - 3rem), (min-width: 1024px) calc((100vw - 6rem + 3rem) * 7 / 12 - 3rem), calc(100vw - 3rem)"
                            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          />
                        </picture>
                      ) : (
                        <div className="w-full h-full flex items-center justify-center p-8 text-sm font-mono text-evergreen-muted">
                          Preview asset unavailable
                        </div>
                      )}
                    </div>
                  </button>
                </div>

                {/* Editorial Details Column */}
                <div
                  className={`lg:col-span-5 space-y-5 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-evergreen text-ivory font-mono text-xs uppercase tracking-wider">
                      <Sparkles size={12} strokeWidth={1.75} className="text-gold" />
                      <span>Featured · {project.workType}</span>
                    </span>
                    <span className="font-mono text-xs text-evergreen-muted">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-2xl sm:text-3xl text-evergreen tracking-tight leading-tight">
                    {project.title}
                  </h3>

                  <p className="font-body text-sm sm:text-base text-evergreen-muted leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tools */}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <Layers
                      size={14}
                      strokeWidth={1.75}
                      className="text-gold-readable mr-1"
                    />
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1 rounded-lg bg-ivory-soft border border-evergreen/12 text-xs font-mono text-evergreen"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="pt-3 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={(e) => onSelectProject(project, e.currentTarget)}
                      className="min-h-[44px] px-5 py-2.5 rounded-full btn-evergreen-primary text-xs font-heading font-semibold uppercase tracking-wider cursor-pointer"
                    >
                      Inspect Artwork
                    </button>

                    <a
                      href={safeBehance}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[42px] inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full btn-glass-light text-xs font-heading font-medium text-evergreen"
                    >
                      <span>View on Behance</span>
                      <ArrowUpRight
                        size={14}
                        strokeWidth={1.75}
                        className="text-gold-readable"
                      />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
