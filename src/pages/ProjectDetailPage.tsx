import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  Cpu,
  Github,
  Layers,
  Target,
  Wrench,
} from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { ProjectVisual } from '../components/ProjectVisual';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (project) {
      document.title = `${project.title} | Nokesh Kothagundla`;
    } else {
      document.title = 'Project Not Found | Nokesh Kothagundla';
    }
    return () => {
      document.title = 'Nokesh Kothagundla | Software Engineer, Full Stack, AI/ML & Data Portfolio';
    };
  }, [project]);

  if (!project) {
    return (
      <main id="main-content" className="mx-auto max-w-4xl px-4 py-24 text-center sm:px-6">
        <h1 className="text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>
          Project Not Found
        </h1>
        <p className="mt-3 text-base" style={{ color: 'var(--text-secondary)' }}>
          The requested project case study does not exist or may have moved.
        </p>
        <Link to="/#projects" className="mt-6 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm btn-primary">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>
      </main>
    );
  }

  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  return (
    <main id="main-content" className="pb-24 pt-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors hover:border-sky-400/50"
          style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)', color: 'var(--text-secondary)' }}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Portfolio Projects</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-6"
        >
          <div className="flex flex-wrap gap-2">
            {project.categories.map((cat) => (
              <span
                key={cat}
                className="rounded-md px-2.5 py-1 font-mono text-xs font-semibold"
                style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--accent-sky)' }}
              >
                {cat}
              </span>
            ))}
          </div>

          <h1 className="mt-3 text-3xl font-bold sm:text-4xl" style={{ color: 'var(--text-primary)' }}>
            {project.title}
          </h1>
          <p className="mt-2 text-base sm:text-lg" style={{ color: 'var(--text-secondary)' }}>
            {project.subtitle}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm btn-primary"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>View Repository on GitHub</span>
            </a>
            <Link
              to="/#resumes"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm btn-secondary"
            >
              <span>Download Matching Role Resume</span>
            </Link>
          </div>
        </motion.div>

        {/* System Visual Preview */}
        <div className="mt-8">
          <ProjectVisual kind={project.visualKind} />
        </div>

        {/* Problem & Objective */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <section className="surface-card rounded-2xl p-6">
            <h2 className="flex items-center gap-2 text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
              <Compass className="h-5 w-5" style={{ color: 'var(--accent-amber)' }} aria-hidden="true" />
              <span>Problem Statement</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {project.details.problem}
            </p>
          </section>

          <section className="surface-card rounded-2xl p-6">
            <h2 className="flex items-center gap-2 text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
              <Target className="h-5 w-5" style={{ color: 'var(--accent-emerald)' }} aria-hidden="true" />
              <span>Objective</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {project.details.objective}
            </p>
          </section>
        </div>

        {/* Architecture Breakdown */}
        <section className="surface-card mt-6 rounded-2xl p-6">
          <h2 className="flex items-center gap-2 text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
            <Layers className="h-5 w-5" style={{ color: 'var(--accent-sky)' }} aria-hidden="true" />
            <span>System Architecture</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {project.details.architectureSummary}
          </p>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {project.details.architectureLayers.map((layer) => (
              <div
                key={layer.layer}
                className="rounded-xl border p-4"
                style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-canvas)' }}
              >
                <p className="font-mono text-xs font-semibold" style={{ color: 'var(--accent-sky)' }}>
                  {layer.layer}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {layer.components.map((comp) => (
                    <span
                      key={comp}
                      className="rounded-md px-2 py-0.5 font-mono text-[11px]"
                      style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }}
                    >
                      {comp}
                    </span>
                  ))}
                </div>
                <p className="mt-2.5 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {layer.responsibility}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Technologies + Implementation */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <section className="surface-card rounded-2xl p-6 lg:col-span-4">
            <h2 className="flex items-center gap-2 text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
              <Cpu className="h-5 w-5" style={{ color: 'var(--accent-indigo)' }} aria-hidden="true" />
              <span>Technologies Used</span>
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-lg border px-3 py-1.5 font-mono text-xs font-medium"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-canvas)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {tech}
                </li>
              ))}
            </ul>
          </section>

          <section className="surface-card rounded-2xl p-6 lg:col-span-8">
            <h2 className="flex items-center gap-2 text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
              <Wrench className="h-5 w-5" style={{ color: 'var(--accent-sky)' }} aria-hidden="true" />
              <span>Implementation Highlights</span>
            </h2>
            <ul className="mt-4 space-y-2.5">
              {project.details.implementation.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent-emerald)' }} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Challenges & Outcomes */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <section className="surface-card rounded-2xl p-6">
            <h2 className="flex items-center gap-2 text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
              <AlertTriangle className="h-5 w-5" style={{ color: 'var(--accent-amber)' }} aria-hidden="true" />
              <span>Engineering Challenges</span>
            </h2>
            <ul className="mt-4 space-y-2.5">
              {project.details.challenges.map((ch) => (
                <li key={ch} className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  • {ch}
                </li>
              ))}
            </ul>
          </section>

          <section className="surface-card rounded-2xl p-6">
            <h2 className="flex items-center gap-2 text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
              <CheckCircle2 className="h-5 w-5" style={{ color: 'var(--accent-emerald)' }} aria-hidden="true" />
              <span>Outcomes</span>
            </h2>
            <ul className="mt-4 space-y-2.5">
              {project.details.outcomes.map((out) => (
                <li key={out} className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  • {out}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Next Project Navigation */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center" style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)' }}>
          <div>
            <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
              Next Case Study
            </p>
            <p className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
              {nextProject.title}
            </p>
          </div>
          <Link
            to={`/projects/${nextProject.slug}`}
            className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm btn-primary"
          >
            <span>Open Project</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
};
