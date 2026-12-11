import React, { useState } from 'react';
import { BehanceProject } from '../../types';
import { ArrowUpRight, Layers } from 'lucide-react';
import { ProjectArtworkFallback } from './ProjectArtworkFallback';
import { getProjectImageSizes } from '../../utils/projectImages';

interface ProjectCardProps {
  project: BehanceProject;
  onSelect: (project: BehanceProject, triggerEl?: HTMLElement | null) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onSelect,
}) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const hasDirectImage = !!project.coverImage && !imageError;
  const imageSizes = getProjectImageSizes(project.gridSpan);

  return (
    <div className={project.gridSpan || 'md:col-span-6'}>
      <article
        className="group bg-ivory rounded-2xl overflow-hidden flex flex-col justify-between cursor-pointer border border-evergreen/14 shadow-evergreen-sm hover:border-gold hover:shadow-evergreen-md transition-all duration-300 h-full"
        onClick={(e) => onSelect(project, e.currentTarget)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(project, e.currentTarget);
          }
        }}
        aria-label={`Open ${project.title} details`}
      >
        {/* ── SHARP, COMPLETELY UNOBSTRUCTED ARTWORK (Zero overlays) ── */}
        <div className="relative w-full aspect-[16/10] overflow-hidden bg-ivory-soft border-b border-evergreen/10">
          {hasDirectImage ? (
            <>
              {!imageLoaded && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-br from-ivory-soft via-ivory to-ivory-soft"
                />
              )}

              <picture className="absolute inset-0 block h-full w-full">
                {project.coverImageSrcSet && (
                  <source type="image/webp" srcSet={project.coverImageSrcSet} sizes={imageSizes} />
                )}
                <img
                  src={project.coverImage}
                  alt={`${project.title} — ${project.categoryLabel} by Jabir Mahmud Kawsar`}
                  onError={() => setImageError(true)}
                  onLoad={() => setImageLoaded(true)}
                  loading="lazy"
                  decoding="async"
                  sizes={imageSizes}
                  className={`w-full h-full object-cover object-center transition-transform duration-400 ease-out group-hover:scale-[1.03] group-focus-visible:scale-[1.03] ${
                    imageLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </picture>
            </>
          ) : (
            <ProjectArtworkFallback project={project} />
          )}
        </div>

        {/* ── METADATA & DESCRIPTION (Clean warm ivory surface) ── */}
        <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between text-left">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-evergreen-muted">
                {project.number} · {project.category}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono tracking-wide bg-evergreen/8 text-evergreen border border-evergreen/15">
                {project.workType}
              </span>
            </div>

            <h3 className="font-heading font-semibold text-lg sm:text-xl text-evergreen tracking-tight group-hover:text-evergreen-deep transition-colors duration-200">
              {project.title}
            </h3>

            <p className="font-body text-xs sm:text-sm text-evergreen-muted line-clamp-2 leading-relaxed mt-2 mb-5">
              {project.description}
            </p>
          </div>

          <div className="pt-3.5 border-t border-evergreen/10 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs text-evergreen-muted min-w-0">
              <Layers size={14} strokeWidth={1.75} className="text-gold-readable shrink-0" />
              <span className="truncate">
                {project.tools.join(' · ')}
              </span>
            </div>

            <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-evergreen group-hover:text-gold-readable transition-colors shrink-0">
              <span>Inspect</span>
              <ArrowUpRight
                size={14}
                strokeWidth={1.75}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
          </div>
        </div>
      </article>
    </div>
  );
};
