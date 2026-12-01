import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Bot,
  Code,
  Database,
  Layers,
  Workflow,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES, type ProficiencyTier } from '../data/portfolio';
import { usePortfolio } from '../context/PortfolioContext';

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  languages: Code,
  fullstack: Layers,
  'backend-db': Database,
  'ai-ml': Bot,
  'data-science': BarChart3,
  'data-eng': Workflow,
  tools: Wrench,
};

const TIER_STYLES: Record<ProficiencyTier, { label: string; color: string }> = {
  Core: { label: 'Core', color: 'var(--accent-sky)' },
  'Project-Proven': { label: 'Project-Proven', color: 'var(--accent-emerald)' },
  Applied: { label: 'Applied', color: 'var(--accent-indigo)' },
};

export const SkillsSection: React.FC = () => {
  const { roleLens } = usePortfolio();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="scroll-mt-20 border-t py-20" style={{ borderColor: 'var(--border-subtle)' }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--accent-sky)' }}>
              Technical Capabilities
            </p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
              Interactive Skills Matrix
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
              Organized across software engineering, full-stack web, AI agents, and data workflows. Tags indicate practical usage context rather than arbitrary percentages.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs" style={{ color: 'var(--text-muted)' }}>
            {Object.entries(TIER_STYLES).map(([key, cfg]) => (
              <span key={key} className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1" style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)' }}>
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: cfg.color }} aria-hidden="true" />
                <span>{cfg.label}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter skill categories">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
              selectedCategory === 'all' ? 'btn-primary' : 'btn-secondary'
            }`}
          >
            All Categories (7)
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === cat.id ? 'btn-primary' : 'btn-secondary'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Category Cards Grid */}
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visibleCategories.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id] ?? Code;
            const matchesLens = roleLens === 'all' || cat.lenses.includes(roleLens);

            return (
              <motion.article
                key={cat.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28 }}
                className={`surface-card rounded-2xl p-5 transition-all ${
                  matchesLens ? '' : 'opacity-55'
                }`}
                style={
                  roleLens !== 'all' && matchesLens
                    ? { borderColor: 'var(--accent-sky)' }
                    : undefined
                }
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                      style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-elevated)' }}
                    >
                      <Icon className="h-5 w-5" style={{ color: 'var(--accent-sky)' }} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {cat.title}
                      </h3>
                      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        {cat.skills.length} skills
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {cat.subtitle}
                </p>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {cat.skills.map((skill) => {
                    const tierStyle = TIER_STYLES[skill.tier];
                    const skillHighlighted = roleLens !== 'all' && skill.lenses.includes(roleLens);
                    return (
                      <li
                        key={`${cat.id}-${skill.name}`}
                        className="inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors"
                        style={{
                          borderColor: skillHighlighted ? 'var(--accent-sky)' : 'var(--border-subtle)',
                          backgroundColor: skillHighlighted ? 'var(--bg-elevated)' : 'var(--bg-canvas)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: tierStyle.color }}
                          aria-hidden="true"
                        />
                        <span>{skill.name}</span>
                        <span className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
                          {tierStyle.label}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
