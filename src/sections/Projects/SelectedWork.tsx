import React, { useState } from 'react';
import { PORTFOLIO_CATEGORIES, BEHANCE_PROJECTS } from '../../data/behanceProjects';
import { DESIGNER } from '../../data/siteData';
import { BehanceProject, ProjectCategory } from '../../types';
import { ProjectCard } from '../../components/portfolio/ProjectCard';
import { ExternalLink, Filter, FolderOpen } from 'lucide-react';

interface SelectedWorkProps {
  onSelectProject: (project: BehanceProject, triggerEl?: HTMLElement | null) => void;
}

export const SelectedWork: React.FC<SelectedWorkProps> = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All Work');

  const filteredProjects =
    activeCategory === 'All Work'
      ? BEHANCE_PROJECTS
      : BEHANCE_PROJECTS.filter((p) => p.category === activeCategory);

  const getCategoryCount = (category: ProjectCategory) => {
    if (category === 'All Work') return BEHANCE_PROJECTS.length;
    return BEHANCE_PROJECTS.filter((p) => p.category === category).length;
  };

  return (
    <section
      id="portfolio"
      className="relative bg-ivory-soft text-evergreen py-20 md:py-28 px-6 md:px-12 border-t border-evergreen/10 text-left"
      aria-labelledby="portfolio-heading"
    >
      <div className="max-w-7xl mx-auto space-y-10 relative z-10">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-evergreen/12 reveal-on-scroll">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold-readable mb-3 flex items-center gap-2.5">
              <span className="w-5 h-px bg-gold" />
              <span>04 / Portfolio Gallery</span>
            </p>
            <h2
              id="portfolio-heading"
              className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-evergreen tracking-tight"
            >
              Portfolio Gallery
            </h2>
            <p className="font-body text-base text-evergreen-muted mt-3">
              A collection of visual experiments, creative explorations and design practice.
            </p>
          </div>

          <a
            href={DESIGNER.behance}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full btn-evergreen-primary text-xs font-heading font-medium tracking-wide shrink-0 w-fit"
            title="View full Behance portfolio"
          >
            <span>Explore Full Behance</span>
            <ExternalLink size={14} strokeWidth={1.75} className="text-gold" />
          </a>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 pb-2 reveal-on-scroll"
          role="tablist"
          aria-label="Portfolio project categories"
        >
          <div className="flex items-center gap-1.5 text-xs font-mono text-evergreen-muted mr-2 shrink-0">
            <Filter size={14} strokeWidth={1.75} className="text-gold-readable" />
            <span>Category:</span>
          </div>

          {PORTFOLIO_CATEGORIES.map((category) => {
            const count = getCategoryCount(category);
            const isSelected = activeCategory === category;

            return (
              <button
                type="button"
                role="tab"
                aria-selected={isSelected}
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`min-h-[38px] px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 ease-out shrink-0 flex items-center gap-1.5 cursor-pointer border ${
                  isSelected
                    ? 'bg-evergreen text-ivory border-evergreen shadow-evergreen-sm'
                    : 'bg-ivory text-evergreen-muted hover:text-evergreen border-evergreen/15 hover:border-gold'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`font-mono text-[10px] ${
                    isSelected ? 'text-gold' : 'text-evergreen-muted/70'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Editorial Asymmetric Gallery Grid */}
        {filteredProjects.length > 0 ? (
          <div
            key={activeCategory}
            className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-7"
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={onSelectProject}
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="glass-ivory rounded-2xl p-10 md:p-14 text-center space-y-4">
            <div className="w-12 h-12 rounded-xl icon-glass-light flex items-center justify-center mx-auto">
              <FolderOpen size={20} strokeWidth={1.75} />
            </div>
            <h3 className="font-heading font-semibold text-lg text-evergreen">
              No {activeCategory} pieces added yet
            </h3>
            <p className="text-sm text-evergreen-muted max-w-md mx-auto leading-relaxed">
              Only authentic, verified projects are displayed here. Real artwork for this category can be added through the centralized gallery configuration or viewed directly on Behance as new works are published.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setActiveCategory('All Work')}
                className="px-5 py-2.5 rounded-full btn-evergreen-primary text-xs font-heading font-semibold cursor-pointer"
              >
                View All Available Work
              </button>
              <a
                href={DESIGNER.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full btn-glass-light text-xs font-heading font-medium"
              >
                <span>Visit Behance</span>
                <ExternalLink size={13} strokeWidth={1.75} className="text-gold-readable" />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
