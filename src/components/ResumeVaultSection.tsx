import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, FileDown, FileText, FolderOpen, Sparkles, Upload } from 'lucide-react';
import { ROLE_RESUMES, type RoleResumeOption } from '../data/resumes';
import sharedDocsManifest from '../data/sharedDocuments.json';
import { usePortfolio } from '../context/PortfolioContext';
import { ROLE_LENSES } from '../data/portfolio';
import { assetUrl } from '../utils/assetUrl';

interface SharedDoc {
  filename: string;
  title: string;
  url: string;
  sizeKb: number;
  updatedAt: string;
}

export const ResumeVaultSection: React.FC = () => {
  const { roleLens, setPreviewResume, announce } = usePortfolio();
  const [localDocs, setLocalDocs] = useState<SharedDoc[]>([]);

  const sharedFiles: SharedDoc[] = [
    ...((sharedDocsManifest as { files?: SharedDoc[] }).files ?? []),
    ...localDocs,
  ];

  const activeLensInfo = ROLE_LENSES.find((l) => l.id === roleLens);
  const recommendedId = activeLensInfo?.recommendedResumeId ?? 'general';

  const handleLocalPdfPreview = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    const mapped: SharedDoc[] = files.map((file) => ({
      filename: file.name,
      title: file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' '),
      url: URL.createObjectURL(file),
      sizeKb: Math.max(1, Math.round(file.size / 1024)),
      updatedAt: new Date().toISOString(),
    }));
    setLocalDocs((prev) => [...prev, ...mapped]);
    announce(`Loaded ${mapped.length} document${mapped.length > 1 ? 's' : ''} for preview`);
    e.target.value = '';
  };

  const openDocPreview = (doc: SharedDoc) => {
    const asResume: RoleResumeOption = {
      id: `doc-${doc.filename}`,
      roleTitle: doc.title,
      shortRole: 'Document',
      lens: 'all',
      fileName: doc.filename,
      fileUrl: doc.url,
      focusSummary: 'Shared team / portfolio PDF document',
      highlightedSkills: [],
      featuredProject: '',
    };
    setPreviewResume(asResume);
  };

  return (
    <section id="resumes" className="scroll-mt-20 border-t py-20" style={{ borderColor: 'var(--border-subtle)' }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--accent-emerald)' }}>
              Recruiter Hub &amp; Role-Based Resumes
            </p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
              Download Tailored Role Resumes &amp; Documents
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
              Select the resume PDF aligned with the role you are hiring for. Every file is ready for immediate inline preview or ATS-friendly PDF download.
            </p>
          </div>

          <a
            href={assetUrl('/resumes/Nokesh_Kothagundla_General_Resume.pdf')}
            download="Nokesh_Kothagundla_General_Resume.pdf"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm btn-primary"
          >
            <FileDown className="h-4 w-4" aria-hidden="true" />
            <span>Download General Resume (PDF)</span>
          </a>
        </div>

        {/* Role-Based Resume Grid (General + 7 Target Roles) */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ROLE_RESUMES.map((resume, idx) => {
            const isRecommended = roleLens !== 'all' && resume.id === recommendedId;
            return (
              <motion.article
                key={resume.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="surface-card flex flex-col justify-between rounded-2xl p-5"
                style={
                  isRecommended || resume.isPrimary
                    ? { borderColor: isRecommended ? 'var(--accent-emerald)' : 'var(--accent-sky)' }
                    : undefined
                }
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold uppercase"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        color: isRecommended ? 'var(--accent-emerald)' : 'var(--accent-sky)',
                      }}
                    >
                      {isRecommended ? 'Matches Lens' : resume.isPrimary ? 'Primary PDF' : resume.shortRole}
                    </span>
                    <FileText className="h-4 w-4" style={{ color: 'var(--text-muted)' }} aria-hidden="true" />
                  </div>

                  <h3 className="mt-3 text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                    {resume.roleTitle}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    {resume.focusSummary}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1">
                    {resume.highlightedSkills.slice(0, 4).map((skill) => (
                      <span
                        key={skill}
                        className="rounded px-1.5 py-0.5 font-mono text-[10px]"
                        style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--text-secondary)' }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t pt-3.5" style={{ borderColor: 'var(--border-subtle)' }}>
                  <button
                    type="button"
                    onClick={() => setPreviewResume(resume)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs btn-secondary cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Preview</span>
                  </button>
                  <a
                    href={assetUrl(resume.fileUrl)}
                    download={resume.fileName}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs btn-primary"
                  >
                    <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>PDF</span>
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Team / Shared Documents Vault & Easy Update Hub */}
        <div className="surface-card mt-10 rounded-2xl p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-elevated)' }}
              >
                <FolderOpen className="h-5 w-5" style={{ color: 'var(--accent-amber)' }} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-base font-bold sm:text-lg" style={{ color: 'var(--text-primary)' }}>
                  Shared Certificates &amp; Team Documents Vault
                </h3>
                <p className="mt-0.5 text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                  Supports instant drop-in PDFs from your team or certificates folder (`public/documents/` or `npm run sync-docs`).
                </p>
              </div>
            </div>

            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold btn-secondary">
              <Upload className="h-4 w-4" style={{ color: 'var(--accent-sky)' }} aria-hidden="true" />
              <span>Attach / Preview Local PDF</span>
              <input
                type="file"
                accept=".pdf,application/pdf,.jpg,.jpeg,.png,image/*"
                multiple
                onChange={handleLocalPdfPreview}
                className="visually-hidden"
              />
            </label>
          </div>

          {sharedFiles.length > 0 ? (
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {sharedFiles.map((doc) => (
                <div
                  key={`${doc.filename}-${doc.url}`}
                  className="flex items-center justify-between gap-3 rounded-xl border p-3.5"
                  style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-canvas)' }}
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                      {doc.title}
                    </p>
                    <p className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      {doc.filename} · {doc.sizeKb} KB
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openDocPreview(doc)}
                      className="rounded-lg border px-2.5 py-1.5 text-xs font-medium hover:border-sky-400/50 cursor-pointer"
                      style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                    >
                      View
                    </button>
                    <a
                      href={assetUrl(doc.url)}
                      download={doc.filename}
                      className="rounded-lg px-2.5 py-1.5 text-xs btn-primary"
                    >
                      Save
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div
              className="mt-5 flex flex-col items-start justify-between gap-3 rounded-xl border border-dashed p-4 sm:flex-row sm:items-center"
              style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-canvas)' }}
            >
              <div className="flex items-start gap-2.5">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent-sky)' }} aria-hidden="true" />
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  When your team shares additional PDFs (certificates, internship letters, or updated resumes), drop them into{' '}
                  <code className="rounded px-1.5 py-0.5" style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-primary)' }}>
                    Desktop/untitled folder
                  </code>{' '}
                  and run{' '}
                  <code className="rounded px-1.5 py-0.5" style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-primary)' }}>
                    npm run sync-docs
                  </code>{' '}
                  or click &ldquo;Attach / Preview Local PDF&rdquo; to inspect them right here.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
