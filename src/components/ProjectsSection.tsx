import { useMemo, useState } from 'react';
import { PROJECTS, type ProjectCategory } from '../data/portfolioData';

type FilterValue = 'all' | ProjectCategory;

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');

  const filters: { value: FilterValue; label: string }[] = [
    { value: 'all', label: `ALL (${PROJECTS.length})` },
    { value: 'iot', label: 'IOT & EMBEDDED' },
    { value: 'mobile', label: 'MOBILE & HARDWARE' },
  ];

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="flex flex-col gap-gutter-lg">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md p-gutter-lg rounded-lg bg-surface-container/60 backdrop-blur-md border border-outline/45">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-sm text-on-surface-variant uppercase">
            SECTION 03 // REPOSITORY INDEX
          </span>
          <h2
            id="projects-heading"
            className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface"
          >
            Featured Projects
          </h2>
        </div>

        <div
          className="flex flex-wrap items-center gap-gutter-sm"
          role="group"
          aria-label="Filter projects by category"
        >
          {filters.map((filter) => {
            const isSelected = activeFilter === filter.value;
            return (
              <button
                key={filter.value}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveFilter(filter.value)}
                className={
                  isSelected
                    ? 'inline-flex items-center px-gutter-md py-gutter-xs rounded bg-primary text-on-primary font-mono text-label-sm border border-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
                    : 'inline-flex items-center px-gutter-md py-gutter-xs rounded bg-surface-container/60 backdrop-blur-md text-on-surface font-mono text-label-sm border border-outline/45 hover:border-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
                }
              >
                <span>{filter.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
        {filteredProjects.map((project) => (
          <article
            key={project.code}
            className="h-full flex flex-col justify-between gap-gutter-lg p-gutter-lg rounded-lg bg-surface-container/70 backdrop-blur-md border border-outline/50 text-on-surface hover:border-primary transition-colors duration-state-change ease-state-change"
          >
            <div className="flex flex-col gap-gutter-md">
              <header className="flex items-start justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-label-sm text-on-surface-variant uppercase">
                    {project.code}
                  </span>
                  <h3 className="font-title text-title-lg text-on-surface">
                    {project.title}
                  </h3>
                </div>
                <span className="material-symbols-outlined text-title-lg text-on-surface-variant" aria-hidden="true">
                  {project.icon}
                </span>
              </header>

              <div>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-xs">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-gutter-sm py-gutter-xs rounded bg-surface-container/60 text-on-surface-variant font-mono text-label-sm border border-outline/40"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <footer className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-outline/30">
              <span className="font-mono text-mono-md text-on-surface-variant">
                {project.repoLabel}
              </span>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-primary text-on-primary font-label text-label-lg hover:bg-secondary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>View repository</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_outward
                </span>
              </a>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}
