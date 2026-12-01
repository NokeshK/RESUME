import React from 'react';
import { motion } from 'framer-motion';
import { Award, BrainCircuit, Code2, Cpu, GraduationCap } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

const PILLARS = [
  {
    icon: GraduationCap,
    title: 'Strong CS Fundamentals',
    description:
      '9.57/10 CGPA at KL University (2023–2027) and 98% in Intermediate MPC, grounded in algorithms, DBMS, and software design.',
    accent: 'var(--accent-sky)',
  },
  {
    icon: Code2,
    title: 'Full-Stack Architecture',
    description:
      'Builds structured client-server applications using React.js, Java, Spring Boot, Spring Security (JWT), MySQL, MongoDB, and Docker.',
    accent: 'var(--accent-indigo)',
  },
  {
    icon: BrainCircuit,
    title: 'AI Agents & Machine Learning',
    description:
      'Applies LangGraph, OpenAI APIs, prompt engineering, and Infosys ML Internship experience to build practical AI and predictive systems.',
    accent: 'var(--accent-emerald)',
  },
  {
    icon: Cpu,
    title: 'Data Science & Engineering',
    description:
      'Transforms raw datasets with Python, Pandas, NumPy, SQL, and ETL pipelines into exploratory insights and predictive models.',
    accent: 'var(--accent-amber)',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="scroll-mt-20 border-t py-20" style={{ borderColor: 'var(--border-subtle)' }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="grid gap-10 lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--accent-sky)' }}>
              About Me
            </p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
              Versatile Engineering Depth Across Software, AI, and Data
            </h2>
            <div className="mt-5 inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium" style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)', color: 'var(--text-secondary)' }}>
              <Award className="h-4 w-4" style={{ color: 'var(--accent-emerald)' }} aria-hidden="true" />
              <span>Infosys Springboard ML Intern · AWS &amp; MongoDB Certified</span>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-7">
            {PERSONAL_INFO.aboutParagraphs.map((paragraph, i) => (
              <p key={i} className="max-w-3xl text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {paragraph}
              </p>
            ))}
          </div>
        </motion.div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="surface-card rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-1"
              >
                <span
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border"
                  style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-elevated)' }}
                >
                  <Icon className="h-5 w-5" style={{ color: pillar.accent }} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
