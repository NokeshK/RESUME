import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION, EXPERIENCES } from '../data/portfolio';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="scroll-mt-20 border-t py-20" style={{ borderColor: 'var(--border-subtle)' }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Experience Timeline */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--accent-sky)' }}>
              Industry Experience
            </p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
              Internship Experience
            </h2>

            <div className="mt-8 relative pl-6 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-slate-600/40">
              {EXPERIENCES.map((exp) => (
                <motion.article
                  key={exp.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4 }}
                  className="surface-card relative rounded-2xl p-6"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[23px] top-7 h-3.5 w-3.5 rounded-full border-2"
                    style={{ borderColor: 'var(--accent-sky)', backgroundColor: 'var(--bg-canvas)' }}
                  />

                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold" style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--accent-emerald)' }}>
                        <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                        {exp.type}
                      </span>
                      <h3 className="mt-2.5 text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                        {exp.role}
                      </h3>
                      <p className="text-sm font-semibold" style={{ color: 'var(--accent-sky)' }}>
                        {exp.company} · {exp.program}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs" style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-canvas)', color: 'var(--text-secondary)' }}>
                      <Calendar className="h-3.5 w-3.5" style={{ color: 'var(--accent-sky)' }} aria-hidden="true" />
                      {exp.duration}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent-emerald)' }} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
                    {exp.environment.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border px-2.5 py-1 font-mono text-[11px]"
                        style={{
                          borderColor: 'var(--border-subtle)',
                          backgroundColor: 'var(--bg-canvas)',
                          color: 'var(--text-muted)',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--accent-emerald)' }}>
              Academic Background
            </p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
              Education
            </h2>

            <div className="mt-8 space-y-4">
              {EDUCATION.map((edu, idx) => (
                <motion.article
                  key={edu.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="surface-card rounded-2xl p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span
                        className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                        style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-elevated)' }}
                      >
                        <GraduationCap className="h-5 w-5" style={{ color: 'var(--accent-sky)' }} aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                          {edu.institution}
                        </h3>
                        <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                          {edu.degree}
                        </p>
                        <p className="mt-1 flex items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                          <span>{edu.period}</span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3 w-3" aria-hidden="true" />
                            {edu.location}
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 rounded-xl border px-3 py-1.5 text-right" style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-elevated)' }}>
                      <p className="font-mono text-[10px] uppercase" style={{ color: 'var(--text-muted)' }}>
                        {edu.scoreLabel}
                      </p>
                      <p className="font-mono text-sm font-bold" style={{ color: 'var(--accent-emerald)' }}>
                        {edu.scoreValue}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-1.5 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
                    {edu.highlights.map((h) => (
                      <li key={h} className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                        • {h}
                      </li>
                    ))}
                  </ul>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
