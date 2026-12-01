import React from 'react';
import { Github, Linkedin, Mail, MapPin, FileDown } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import { assetUrl } from '../utils/assetUrl';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t py-10" style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)' }}>
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div>
          <p className="font-semibold text-base" style={{ color: 'var(--text-primary)' }}>
            {PERSONAL_INFO.name}
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-sm" style={{ color: 'var(--text-muted)' }}>
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{PERSONAL_INFO.location} · {PERSONAL_INFO.educationSummary}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors hover:border-sky-400/50"
            style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Email</span>
          </a>
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors hover:border-sky-400/50"
            style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors hover:border-sky-400/50"
            style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
          >
            <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
          <a
            href={assetUrl('/resumes/Nokesh_Kothagundla_General_Resume.pdf')}
            download="Nokesh_Kothagundla_General_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs btn-primary"
          >
            <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume PDF</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
