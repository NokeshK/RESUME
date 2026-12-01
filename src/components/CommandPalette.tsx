import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, FileDown, FolderGit2, Search, Sparkles, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { PROJECTS } from '../data/projects';
import { ROLE_RESUMES } from '../data/resumes';

interface CommandItem {
  id: string;
  group: 'Sections' | 'Projects' | 'Role Resumes';
  title: string;
  subtitle: string;
  action: () => void;
}

export const CommandPalette: React.FC = () => {
  const { commandOpen, setCommandOpen, setPreviewResume } = usePortfolio();
  const [query, setQuery] = useState('');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (commandOpen && !dialog.open) {
      dialog.showModal();
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 30);
    } else if (!commandOpen && dialog.open) {
      dialog.close();
    }
  }, [commandOpen]);

  const jumpToSection = (hash: string) => {
    setCommandOpen(false);
    if (location.pathname !== '/') {
      navigate('/' + hash);
    } else {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const items: CommandItem[] = useMemo(() => {
    const sections: CommandItem[] = [
      { id: 'sec-about', group: 'Sections', title: 'About Nokesh Kothagundla', subtitle: 'KL University · 9.57/10 CGPA · Engineering Profile', action: () => jumpToSection('#about') },
      { id: 'sec-skills', group: 'Sections', title: 'Technical Skills Matrix', subtitle: 'Java, Python, Spring Boot, React, LangGraph, SQL, ETL', action: () => jumpToSection('#skills') },
      { id: 'sec-projects', group: 'Sections', title: 'Featured Projects', subtitle: 'Filterable Full Stack, AI/ML & Data Engineering projects', action: () => jumpToSection('#projects') },
      { id: 'sec-exp', group: 'Sections', title: 'Internship Experience & Education', subtitle: 'Infosys Springboard Machine Learning Intern + Degrees', action: () => jumpToSection('#experience') },
      { id: 'sec-cert', group: 'Sections', title: 'Certifications & Achievements', subtitle: 'AWS, MongoDB, IIT Kharagpur Java, GitHub, PwC Launchpad', action: () => jumpToSection('#credentials') },
      { id: 'sec-resumes', group: 'Sections', title: 'Recruiter Resume & Document Hub', subtitle: '7 role-tailored PDFs & shared team documents', action: () => jumpToSection('#resumes') },
      { id: 'sec-contact', group: 'Sections', title: 'Contact & Hire Me', subtitle: 'Email, LinkedIn, GitHub & direct message form', action: () => jumpToSection('#contact') },
    ];

    const projectItems: CommandItem[] = PROJECTS.map((p) => ({
      id: `proj-${p.slug}`,
      group: 'Projects',
      title: p.title,
      subtitle: p.technologies.join(' · '),
      action: () => {
        setCommandOpen(false);
        navigate(`/projects/${p.slug}`);
      },
    }));

    const resumeItems: CommandItem[] = ROLE_RESUMES.map((r) => ({
      id: `res-${r.id}`,
      group: 'Role Resumes',
      title: `${r.roleTitle} (PDF)`,
      subtitle: r.highlightedSkills.join(', '),
      action: () => {
        setCommandOpen(false);
        setPreviewResume(r);
      },
    }));

    return [...sections, ...projectItems, ...resumeItems];
  }, [location.pathname, navigate, setCommandOpen, setPreviewResume]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.title.toLowerCase().includes(q) ||
        i.subtitle.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="cmd-palette-title"
      onCancel={(e) => {
        e.preventDefault();
        setCommandOpen(false);
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) setCommandOpen(false);
      }}
      className="portfolio-dialog max-w-2xl overflow-hidden"
    >
      <div className="flex items-center gap-3 border-b px-4 py-3.5" style={{ borderColor: 'var(--border-subtle)' }}>
        <Search className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-sky)' }} aria-hidden="true" />
        <h2 id="cmd-palette-title" className="visually-hidden">
          Recruiter Quick Navigation
        </h2>
        <label htmlFor="cmd-search-input" className="visually-hidden">
          Search sections, projects, or role-specific resumes
        </label>
        <input
          id="cmd-search-input"
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Jump to project, skill section, or role-specific resume..."
          className="w-full bg-transparent text-sm focus:outline-none"
          style={{ color: 'var(--text-primary)' }}
        />
        <button
          type="button"
          onClick={() => setCommandOpen(false)}
          aria-label="Close quick jump palette"
          className="rounded-lg p-1.5 transition-colors hover:bg-white/10"
          style={{ color: 'var(--text-muted)' }}
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="max-h-[60vh] overflow-y-auto p-2">
        {filtered.length === 0 ? (
          <p className="px-4 py-8 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
            No matching sections, projects, or resumes found.
          </p>
        ) : (
          <ul className="space-y-1">
            {filtered.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={item.action}
                  className="flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-sky-500/10"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border"
                      style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-elevated)' }}
                    >
                      {item.group === 'Projects' ? (
                        <FolderGit2 className="h-4 w-4" style={{ color: 'var(--accent-indigo)' }} aria-hidden="true" />
                      ) : item.group === 'Role Resumes' ? (
                        <FileDown className="h-4 w-4" style={{ color: 'var(--accent-emerald)' }} aria-hidden="true" />
                      ) : (
                        <Sparkles className="h-4 w-4" style={{ color: 'var(--accent-sky)' }} aria-hidden="true" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                        {item.title}
                      </p>
                      <p className="truncate text-xs" style={{ color: 'var(--text-muted)' }}>
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="flex shrink-0 items-center gap-1.5 text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                    {item.group}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </dialog>
  );
};
