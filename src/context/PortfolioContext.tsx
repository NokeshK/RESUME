import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { RoleLensId } from '../data/portfolio';
import type { RoleResumeOption } from '../data/resumes';

type ThemeMode = 'dark' | 'light';

interface PortfolioContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  roleLens: RoleLensId;
  setRoleLens: (lens: RoleLensId) => void;
  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
  previewResume: RoleResumeOption | null;
  setPreviewResume: (resume: RoleResumeOption | null) => void;
  announcement: string;
  announce: (message: string) => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('nk-theme');
      return saved === 'light' || saved === 'dark' ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [roleLens, setRoleLens] = useState<RoleLensId>('all');
  const [commandOpen, setCommandOpen] = useState(false);
  const [previewResume, setPreviewResume] = useState<RoleResumeOption | null>(null);
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme;
    try {
      localStorage.setItem('nk-theme', theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const announce = useCallback((message: string) => {
    setAnnouncement('');
    window.setTimeout(() => setAnnouncement(message), 40);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      announce(`Switched to ${next} theme`);
      return next;
    });
  }, [announce]);

  const value = useMemo(
    () => ({
      theme,
      toggleTheme,
      roleLens,
      setRoleLens,
      commandOpen,
      setCommandOpen,
      previewResume,
      setPreviewResume,
      announcement,
      announce,
    }),
    [theme, toggleTheme, roleLens, commandOpen, previewResume, announcement, announce]
  );

  return (
    <PortfolioContext.Provider value={value}>
      {children}
      <div className="visually-hidden" role="status" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>
    </PortfolioContext.Provider>
  );
};

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used inside PortfolioProvider');
  }
  return ctx;
}
