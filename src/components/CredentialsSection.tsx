import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, ExternalLink, Eye, FileDown, ShieldCheck, Sparkles, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS, type AchievementItem, type CertificationItem } from '../data/portfolio';
import { usePortfolio } from '../context/PortfolioContext';
import { assetUrl } from '../utils/assetUrl';

const ACHIEVEMENT_GROUPS: Array<'All' | AchievementItem['group']> = [
  'All',
  'Programs',
  'Academic',
  'Coding',
  'Technical Activities',
];

export const CredentialsSection: React.FC = () => {
  const { setPreviewResume } = usePortfolio();
  const [selectedCertCategory, setSelectedCertCategory] = useState<string>('All');
  const [selectedAchievementGroup, setSelectedAchievementGroup] = useState<'All' | AchievementItem['group']>('All');

  const certCategories = ['All', 'Cloud', 'Database', 'Programming', 'DevOps', 'Program', 'Communication'];
  const visibleCerts =
    selectedCertCategory === 'All'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((c) => c.category === selectedCertCategory);

  const visibleAchievements =
    selectedAchievementGroup === 'All'
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((a) => a.group === selectedAchievementGroup);

  const openCertificatePreview = (cert: CertificationItem) => {
    setPreviewResume({
      id: `cert-${cert.id}`,
      roleTitle: `${cert.title} — ${cert.issuer}`,
      shortRole: cert.badgeCode,
      lens: 'all',
      fileName: cert.documentFilename,
      fileUrl: cert.documentUrl,
      focusSummary: cert.summary,
      highlightedSkills: [],
      featuredProject: '',
    });
  };

  return (
    <section id="credentials" className="scroll-mt-20 border-t py-20" style={{ borderColor: 'var(--border-subtle)' }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Certifications Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--accent-sky)' }}>
              Verified Credentials
            </p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
              Certifications &amp; Programs
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
              Verified certifications across cloud infrastructure, NoSQL databases, Java programming, GitHub workflows, PwC Launchpad, and English proficiency. Inspect or download any certificate directly.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter certifications">
            {certCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCertCategory(cat)}
                aria-pressed={selectedCertCategory === cat}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  selectedCertCategory === cat ? 'btn-primary' : 'btn-secondary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Certifications Grid */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCerts.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: idx * 0.04 }}
              className="surface-card flex flex-col justify-between rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold"
                    style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--accent-sky)' }}
                  >
                    {cert.badgeCode}
                  </span>
                  <ShieldCheck className="h-4 w-4" style={{ color: 'var(--accent-emerald)' }} aria-hidden="true" />
                </div>

                <h3 className="mt-3 text-base font-bold leading-snug" style={{ color: 'var(--text-primary)' }}>
                  {cert.title}
                </h3>
                <p className="mt-1 text-xs font-medium" style={{ color: 'var(--accent-indigo)' }}>
                  {cert.issuer}
                </p>
                <p className="mt-1.5 font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  {cert.issuedMeta}
                </p>
                {cert.credentialId && (
                  <p className="mt-0.5 truncate font-mono text-[11px]" style={{ color: 'var(--accent-emerald)' }}>
                    {cert.credentialId}
                  </p>
                )}
                <p className="mt-2.5 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {cert.summary}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openCertificatePreview(cert)}
                    className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs btn-primary cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>View Certificate</span>
                  </button>
                  <a
                    href={assetUrl(cert.documentUrl)}
                    download={cert.documentFilename}
                    aria-label={`Download ${cert.title}`}
                    className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs btn-secondary"
                  >
                    <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold hover:underline"
                    style={{ color: 'var(--accent-sky)' }}
                  >
                    <span>{cert.credentialLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Programs, Academic, Coding & Technical Activities */}
        <div className="mt-16">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h3 className="text-xl font-bold sm:text-2xl" style={{ color: 'var(--text-primary)' }}>
                Programs, Academic &amp; Technical Activities
              </h3>
              <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
                PwC Advisory Launchpad, academic milestones, coding practice, and multi-domain engineering activities.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter achievements">
              {ACHIEVEMENT_GROUPS.map((group) => (
                <button
                  key={group}
                  type="button"
                  onClick={() => setSelectedAchievementGroup(group)}
                  aria-pressed={selectedAchievementGroup === group}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                    selectedAchievementGroup === group ? 'btn-primary' : 'btn-secondary'
                  }`}
                >
                  {group}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visibleAchievements.map((item) => (
              <article key={item.id} className="surface-card rounded-2xl p-5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-0.5 font-mono text-[11px] font-medium"
                    style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--accent-amber)' }}
                  >
                    {item.group === 'Coding' ? (
                      <Code2 className="h-3 w-3" aria-hidden="true" />
                    ) : item.group === 'Programs' ? (
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      <Trophy className="h-3 w-3" aria-hidden="true" />
                    )}
                    {item.group}
                  </span>
                  {item.linkUrl && (
                    <a
                      href={assetUrl(item.linkUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open link for ${item.title}`}
                      className="inline-flex items-center gap-1 text-xs font-medium hover:underline"
                      style={{ color: 'var(--accent-sky)' }}
                    >
                      <span>View</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
                <h4 className="mt-3 text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                  {item.title}
                </h4>
                <p className="mt-0.5 text-xs font-medium" style={{ color: 'var(--accent-sky)' }}>
                  {item.organization}
                </p>
                <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
