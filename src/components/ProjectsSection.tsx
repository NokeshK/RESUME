import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github } from 'lucide-react';
import { PROJECT_FILTERS, PROJECTS, type ProjectCategory } from '../data/projects';
import { usePortfolio } from '../context/PortfolioContext';
import { ProjectVisual } from './ProjectVisual';

export const ProjectsSection: React.FC = () => {
  const { roleLens } = usePortfolio();
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>('All');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section id="projects" className="scroll-mt-20 border-t py-20" style={{ borderColor: 'var(--border-subtle)' }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--accent-sky)' }}>
              Featured Engineering Work
            </p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
              Projects &amp; Architectural Case Studies
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
              Filter by engineering discipline and open any project to inspect its problem statement, architecture layers, implementation choices, challenges, and outcomes.
            </p>
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects by domain">
          {PROJECT_FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                activeFilter === filter ? 'btn-primary' : 'btn-secondary'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => {
            const lensMatch = roleLens === 'all' || project.lenses.includes(roleLens);
            return (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className={`surface-card flex flex-col justify-between rounded-2xl p-5 transition-all duration-200 hover:-translate-y-1 ${
                  lensMatch ? '' : 'opacity-65'
                }`}
                style={
                  roleLens !== 'all' && lensMatch
                    ? { borderColor: 'var(--accent-sky)' }
                    : undefined
                }
              >
                <div>
                  <ProjectVisual kind={project.visualKind} compact />

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.categories.map((cat) => (
                      <span
                        key={cat}
                        className="rounded-md px-2 py-0.5 font-mono text-[11px] font-medium"
                        style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--accent-sky)' }}
                      >
                        {cat}
                      </span>
                    ))}
                  </div>

                  <h3 className="mt-3 text-xl font-bold leading-snug" style={{ color: 'var(--text-primary)' }}>
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {project.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {project.highlights.slice(0, 4).map((hl) => (
                      <li key={hl} className="flex items-start gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent-emerald)' }} aria-hidden="true" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border px-2 py-0.5 font-mono text-[11px]"
                        style={{
                          borderColor: 'var(--border-subtle)',
                          backgroundColor: 'var(--bg-canvas)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold btn-primary"
                  >
                    <span>Explore Case Study</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs btn-secondary"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>Code</span>
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
