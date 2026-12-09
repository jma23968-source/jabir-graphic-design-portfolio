import React from 'react';
import { BehanceProject } from '../../types';
import { Layers } from 'lucide-react';

interface ProjectArtworkFallbackProps {
  project: BehanceProject;
}

export const ProjectArtworkFallback: React.FC<ProjectArtworkFallbackProps> = ({ project }) => {
  return (
    <div className="w-full h-full min-h-[240px] p-6 sm:p-8 flex flex-col justify-between bg-ivory-soft text-left">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-gold-readable">
          {project.categoryLabel}
        </span>
        <span className="font-mono text-[11px] text-evergreen-muted">
          #{project.number}
        </span>
      </div>

      <div className="my-auto py-4">
        <div className="w-10 h-10 rounded-xl icon-glass-light flex items-center justify-center mb-3">
          <Layers size={18} strokeWidth={1.75} />
        </div>
        <h4 className="font-heading font-semibold text-lg text-evergreen tracking-tight">
          {project.title}
        </h4>
        <p className="font-body text-xs sm:text-sm text-evergreen-muted mt-1.5 line-clamp-2">
          {project.description}
        </p>
      </div>

      <div className="flex items-center justify-between text-[11px] font-mono text-evergreen-muted pt-3 border-t border-evergreen/12">
        <span>{project.workType}</span>
        <span>Preview asset unavailable</span>
      </div>
    </div>
  );
};
