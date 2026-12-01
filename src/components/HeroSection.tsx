import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  Database,
  FileDown,
  Github,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Server,
  Sparkles,
} from 'lucide-react';
import { PERSONAL_INFO, ROLE_LENSES } from '../data/portfolio';
import { usePortfolio } from '../context/PortfolioContext';
import { assetUrl } from '../utils/assetUrl';

const ARCHITECTURE_NODES = [
  {
    id: 'fullstack',
    label: 'Full-Stack & API Layer',
    stack: 'React.js · Java · Spring Boot · JWT · Docker',
    detail: 'Role-based REST platforms, Spring Security, and containerized production builds.',
    icon: Layers,
    color: 'var(--accent-sky)',
  },
  {
    id: 'ai',
    label: 'Agentic AI & ML Core',
    stack: 'Python · LangGraph · OpenAI APIs · n8n',
    detail: 'Parallel multi-agent research workflows, LLM orchestration, and predictive ML.',
    icon: Bot,
    color: 'var(--accent-indigo)',
  },
  {
    id: 'data',
    label: 'Data & Analytics Pipeline',
    stack: 'SQL · Pandas · NumPy · MySQL · MongoDB',
    detail: 'Real-world dataset transformation, ETL fundamentals, EDA, and forecasting.',
    icon: Database,
    color: 'var(--accent-emerald)',
  },
];

export const HeroSection: React.FC = () => {
  const { roleLens, setRoleLens } = usePortfolio();
  const [activeNode, setActiveNode] = useState<string>('fullstack');

  const scrollTo = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden pt-10 pb-20 sm:pt-16 sm:pb-28">
      {/* Ambient architectural background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-blueprint-grid opacity-75" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full blur-3xl animate-pulse-slow"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(56,189,248,0.16) 0%, rgba(99,102,241,0.10) 45%, transparent 72%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Identity, Headline, CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            {/* Availability Pill */}
            <div className="mb-5 inline-flex flex-wrap items-center gap-2.5 rounded-full border px-3.5 py-1.5 text-xs font-medium" style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-surface)' }}>
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <span style={{ color: 'var(--text-primary)' }}>{PERSONAL_INFO.availability}</span>
            </div>

            <p className="font-mono text-sm font-medium tracking-wide" style={{ color: 'var(--accent-sky)' }}>
              {PERSONAL_INFO.greeting}
            </p>

            <h1 className="mt-2.5 text-3xl font-bold tracking-tight sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]" style={{ color: 'var(--text-primary)' }}>
              Building{' '}
              <span className="gradient-accent-text">Intelligent Software.</span>
              <br />
              Engineering Real-World Solutions.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed sm:text-lg" style={{ color: 'var(--text-secondary)' }}>
              {PERSONAL_INFO.supportingDescription}
            </p>

            {/* Quick Recruiter Metadata */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>
              <span className="inline-flex items-center gap-1.5">
                <Server className="h-4 w-4" style={{ color: 'var(--accent-sky)' }} aria-hidden="true" />
                {PERSONAL_INFO.status}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" style={{ color: 'var(--accent-emerald)' }} aria-hidden="true" />
                {PERSONAL_INFO.location}
              </span>
            </div>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollTo('#projects')}
                className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm btn-primary cursor-pointer"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={assetUrl('/resumes/Nokesh_Kothagundla_General_Resume.pdf')}
                download="Nokesh_Kothagundla_General_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm btn-secondary"
              >
                <FileDown className="h-4 w-4" style={{ color: 'var(--accent-sky)' }} aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={() => scrollTo('#contact')}
                className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm btn-secondary cursor-pointer"
              >
                <Mail className="h-4 w-4" style={{ color: 'var(--accent-emerald)' }} aria-hidden="true" />
                <span>Let&apos;s Connect</span>
              </button>
            </div>

            {/* Social Links + Hiring Lens Quick Switch */}
            <div className="mt-7 flex flex-wrap items-center gap-3 pt-4 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors hover:border-sky-400/50"
                style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)', color: 'var(--text-secondary)' }}
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub (@NokeshK)</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors hover:border-sky-400/50"
                style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)', color: 'var(--text-secondary)' }}
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn Profile</span>
              </a>

              <div className="ml-auto hidden sm:flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--accent-amber)' }} aria-hidden="true" />
                <span>Tailor portfolio for:</span>
                <div className="flex items-center gap-1">
                  {ROLE_LENSES.slice(1).map((lens) => (
                    <button
                      key={lens.id}
                      type="button"
                      onClick={() => setRoleLens(roleLens === lens.id ? 'all' : lens.id)}
                      className={`rounded-md px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                        roleLens === lens.id ? 'btn-primary' : 'border hover:border-sky-400/50'
                      }`}
                      style={
                        roleLens === lens.id
                          ? undefined
                          : { borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }
                      }
                    >
                      {lens.shortLabel}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right column: Interactive Systems Architecture Blueprint Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="surface-card relative overflow-hidden rounded-2xl p-5 sm:p-6">
              {/* Top terminal-like bar */}
              <div className="mb-4 flex items-center justify-between border-b pb-3" style={{ borderColor: 'var(--border-subtle)' }}>
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" aria-hidden="true" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" aria-hidden="true" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" aria-hidden="true" />
                  <span className="ml-2 font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    engineering-topology.tsx
                  </span>
                </div>
                <span className="rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold" style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--accent-emerald)' }}>
                  CGPA 9.57/10
                </span>
              </div>

              {/* Interactive System Layers */}
              <div className="space-y-3" role="group" aria-label="Interactive engineering capabilities diagram">
                {ARCHITECTURE_NODES.map((node, index) => {
                  const Icon = node.icon;
                  const isActive = activeNode === node.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveNode(node.id)}
                      className={`group relative w-full rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                        isActive ? 'shadow-md' : 'opacity-85 hover:opacity-100'
                      }`}
                      style={{
                        borderColor: isActive ? node.color : 'var(--border-subtle)',
                        backgroundColor: isActive ? 'var(--bg-elevated)' : 'var(--bg-canvas)',
                      }}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <span
                            className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border"
                            style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)' }}
                          >
                            <Icon className="h-4 w-4" style={{ color: node.color }} aria-hidden="true" />
                          </span>
                          <div>
                            <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                              {node.label}
                            </p>
                            <p className="mt-0.5 font-mono text-[11px]" style={{ color: node.color }}>
                              {node.stack}
                            </p>
                          </div>
                        </div>
                        <span className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
                          0{index + 1}
                        </span>
                      </div>

                      {isActive && (
                        <motion.p
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-2.5 border-t pt-2 text-xs leading-relaxed"
                          style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
                        >
                          {node.detail}
                        </motion.p>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Live telemetry footer */}
              <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border p-3 text-center" style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-canvas)' }}>
                <div>
                  <p className="font-mono text-sm font-bold" style={{ color: 'var(--accent-sky)' }}>
                    KL Univ
                  </p>
                  <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    B.Tech 2027
                  </p>
                </div>
                <div className="border-x" style={{ borderColor: 'var(--border-subtle)' }}>
                  <p className="font-mono text-sm font-bold" style={{ color: 'var(--accent-indigo)' }}>
                    Infosys
                  </p>
                  <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    ML Intern
                  </p>
                </div>
                <div>
                  <p className="font-mono text-sm font-bold" style={{ color: 'var(--accent-emerald)' }}>
                    7 Roles
                  </p>
                  <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    Tailored PDFs
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
