import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Command, FileDown, Menu, Moon, Sparkles, Sun, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { PERSONAL_INFO, ROLE_LENSES } from '../data/portfolio';
import { assetUrl } from '../utils/assetUrl';

const NAV_LINKS = [
  { label: 'About', hash: '#about' },
  { label: 'Skills', hash: '#skills' },
  { label: 'Projects', hash: '#projects' },
  { label: 'Experience', hash: '#experience' },
  { label: 'Credentials', hash: '#credentials' },
  { label: 'Resumes', hash: '#resumes' },
  { label: 'Contact', hash: '#contact' },
];

export const Navbar: React.FC = () => {
  const { theme, toggleTheme, roleLens, setRoleLens, setCommandOpen } = usePortfolio();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSectionClick = (hash: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/' + hash);
      return;
    }
    const target = document.querySelector(hash);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled ? 'glass-panel border-b shadow-lg' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <a
        href="#main-content"
        className="visually-hidden fixed left-3 top-3 z-50 rounded-lg px-4 py-2 text-sm font-semibold btn-primary"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2.5 rounded-lg py-1 pr-2 text-left transition-opacity hover:opacity-90"
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded-xl font-mono text-sm font-bold tracking-tight"
            style={{
              background: 'linear-gradient(135deg var(--in-oklab), var(--accent-sky), var(--accent-indigo))',
              color: '#06101c',
            }}
          >
            {PERSONAL_INFO.initials}
          </span>
          <span className="hidden sm:block">
            <span className="block font-semibold text-sm leading-tight" style={{ color: 'var(--text-primary)' }}>
              {PERSONAL_INFO.name}
            </span>
            <span className="block font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
              CSE · AI · Full Stack · Data
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => (
            <button
              key={item.hash}
              type="button"
              onClick={() => handleSectionClick(item.hash)}
              className="rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-white/5"
              style={{ color: 'var(--text-secondary)' }}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* Recruiter Role Lens Indicator */}
          <div className="hidden xl:flex items-center gap-1 rounded-xl border px-2 py-1" style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)' }}>
            <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--accent-sky)' }} aria-hidden="true" />
            <label htmlFor="nav-role-lens" className="visually-hidden">
              Hiring role focus
            </label>
            <select
              id="nav-role-lens"
              value={roleLens}
              onChange={(e) => setRoleLens(e.target.value as typeof roleLens)}
              className="bg-transparent text-xs font-medium focus:outline-none cursor-pointer pr-1"
              style={{ color: 'var(--text-secondary)' }}
            >
              {ROLE_LENSES.map((lens) => (
                <option key={lens.id} value={lens.id} style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }}>
                  Lens: {lens.shortLabel}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            aria-label="Open quick recruiter navigation (Command+K)"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-medium transition-colors hover:border-sky-400/50"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-secondary)',
            }}
          >
            <Command className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Quick Jump</span>
            <kbd
              className="rounded border px-1.5 py-0.5 font-mono text-[10px]"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--text-muted)' }}
            >
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border transition-colors hover:border-sky-400/50"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-primary)',
            }}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={assetUrl('/resumes/Nokesh_Kothagundla_General_Resume.pdf')}
            download="Nokesh_Kothagundla_General_Resume.pdf"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm btn-primary"
          >
            <FileDown className="h-4 w-4" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border lg:hidden"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-primary)',
            }}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className="border-t px-4 py-4 lg:hidden"
          style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)' }}
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <button
                key={item.hash}
                type="button"
                onClick={() => handleSectionClick(item.hash)}
                className="rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors hover:bg-white/5"
                style={{ color: 'var(--text-primary)' }}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="mt-3 flex flex-wrap items-center gap-2 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
            <a
              href={assetUrl('/resumes/Nokesh_Kothagundla_General_Resume.pdf')}
              download="Nokesh_Kothagundla_General_Resume.pdf"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm btn-primary"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setCommandOpen(true);
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-sm btn-secondary"
            >
              <Command className="h-4 w-4" aria-hidden="true" />
              Quick Jump
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
