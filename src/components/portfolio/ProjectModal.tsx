import React, { useState, useEffect, useRef } from 'react';
import { BehanceProject } from '../../types';
import {
  X,
  ExternalLink,
  Layers,
  ArrowLeft,
  ChevronRight,
  Tag,
} from 'lucide-react';
import { isSafeUrl } from '../../utils/security';
import { ProjectArtworkFallback } from './ProjectArtworkFallback';

interface ProjectModalProps {
  project: BehanceProject | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (project) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
      setImageError(false);
      setImageLoaded(false);
      setTimeout(() => closeButtonRef.current?.focus(), 20);
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  const safeBehanceUrl = isSafeUrl(project.behanceUrl) ? project.behanceUrl : '#';
  const hasDirectImage = !!project.coverImage && !imageError;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-evergreen-deep/82 backdrop-blur-sm transition-opacity duration-200 ease-out"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl bg-ivory text-evergreen border border-gold/45 shadow-evergreen-lg overflow-hidden text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header (Deep Evergreen bar) */}
        <div className="p-5 sm:p-6 pb-4 bg-evergreen text-ivory border-b border-gold/30 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 text-xs text-ivory/75 mb-2 font-mono">
              <button
                type="button"
                onClick={onClose}
                className="hover:text-gold transition-colors flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft size={14} strokeWidth={1.75} />
                <span>Portfolio</span>
              </button>
              <ChevronRight size={12} strokeWidth={1.75} className="text-gold" />
              <span className="text-gold uppercase">{project.category}</span>
              <ChevronRight size={12} strokeWidth={1.75} className="text-ivory/45" />
              <span className="text-ivory">{project.workType}</span>
            </div>

            <h2
              id="modal-title"
              className="font-heading text-xl sm:text-2xl font-bold text-ivory tracking-tight"
            >
              {project.title}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl bg-evergreen-deep border border-gold/40 text-ivory hover:border-gold transition-colors cursor-pointer shrink-0"
            aria-label="Close project modal"
          >
            <X size={20} strokeWidth={1.75} />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="p-5 sm:p-8 overflow-y-auto space-y-6">
          {/* Unblurred Full Artwork Viewer */}
          <div className="relative rounded-xl overflow-hidden border border-evergreen/15 bg-ivory-soft flex items-center justify-center min-h-[260px]">
            {hasDirectImage ? (
              <div className="relative w-full flex items-center justify-center p-2">
                {!imageLoaded && (
                  <div className="absolute inset-0 bg-ivory-soft flex items-center justify-center">
                    <span className="text-xs font-mono text-evergreen-muted">
                      Loading full resolution preview...
                    </span>
                  </div>
                )}
                <picture className="block w-full">
                  {project.coverImageSrcSet && (
                    <source
                      type="image/webp"
                      srcSet={project.coverImageSrcSet}
                      sizes="(min-width: 1280px) 1120px, 92vw"
                    />
                  )}
                  <img
                    src={project.coverImage}
                    alt={`${project.title} — Full Preview`}
                    onError={() => setImageError(true)}
                    onLoad={() => setImageLoaded(true)}
                    decoding="async"
                    sizes="(min-width: 1280px) 1120px, 92vw"
                    className={`w-full h-auto max-h-[540px] object-contain rounded-lg transition-opacity duration-200 ease-out ${
                      imageLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </picture>
              </div>
            ) : (
              <ProjectArtworkFallback project={project} />
            )}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-gold-readable">
              Project Overview
            </p>
            <p className="text-sm sm:text-base text-evergreen-muted leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Metadata & Tools */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-evergreen/12">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-evergreen-muted mb-3">
                <Layers size={14} strokeWidth={1.75} className="text-gold-readable" />
                <span>Verified Tools</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1.5 text-xs rounded-lg bg-ivory-soft text-evergreen font-mono border border-evergreen/15"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-evergreen-muted mb-3">
                <Tag size={14} strokeWidth={1.75} className="text-gold-readable" />
                <span>Classification</span>
              </div>
              <ul className="space-y-1.5 text-xs sm:text-sm text-evergreen-muted">
                <li>Category: {project.categoryLabel}</li>
                <li>Scope: {project.workType} (Behance Showcase)</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-5 sm:p-6 pt-4 border-t border-evergreen/12 bg-ivory-soft flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto min-h-[42px] px-5 py-2.5 rounded-full btn-glass-light text-xs font-heading font-medium cursor-pointer flex items-center justify-center gap-2"
          >
            <ArrowLeft size={14} strokeWidth={1.75} />
            <span>Back to Gallery</span>
          </button>

          <a
            href={safeBehanceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto min-h-[42px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full btn-evergreen-primary text-xs font-heading font-semibold uppercase tracking-wider cursor-pointer"
          >
            <span>Open on Behance</span>
            <ExternalLink size={14} strokeWidth={1.75} className="text-gold" />
          </a>
        </div>
      </div>
    </div>
  );
};
