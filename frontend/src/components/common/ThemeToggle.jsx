import React, { useState, useEffect } from 'react';

const THEME_STORAGE_KEY = 'agro-theme';

function applyThemeToDocument(mode, persist = false) {
  const root = document.documentElement;
  const isDark = mode === 'dark';

  root.classList.toggle('dark', isDark);
  root.dataset.theme = mode;

  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute('content', persist ? mode : 'light dark');
  }

  if (persist) {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, mode);
    } catch {
      /* Ignorar si storage está bloqueado */
    }
  }
}

export const ThemeToggle = ({ compact = false }) => {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setIsDark(document.documentElement.classList.contains('dark'));

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemChange = (event) => {
      try {
        const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
        if (!stored) {
          const nextMode = event.matches ? 'dark' : 'light';
          applyThemeToDocument(nextMode, false);
          setIsDark(event.matches);
        }
      } catch {
        const nextMode = event.matches ? 'dark' : 'light';
        applyThemeToDocument(nextMode, false);
        setIsDark(event.matches);
      }
    };

    const handleStorageSync = (event) => {
      if (event.key === THEME_STORAGE_KEY) {
        const nextMode =
          event.newValue === 'dark' ||
          (!event.newValue && window.matchMedia('(prefers-color-scheme: dark)').matches)
            ? 'dark'
            : 'light';
        applyThemeToDocument(nextMode, false);
        setIsDark(nextMode === 'dark');
      }
    };

    mediaQuery.addEventListener('change', handleSystemChange);
    window.addEventListener('storage', handleStorageSync);
    return () => {
      mediaQuery.removeEventListener('change', handleSystemChange);
      window.removeEventListener('storage', handleStorageSync);
    };
  }, []);

  const handleToggle = () => {
    const nextMode = isDark ? 'light' : 'dark';
    applyThemeToDocument(nextMode, true);
    setIsDark(nextMode === 'dark');
  };

  const label = isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={label}
      aria-pressed={mounted ? isDark : undefined}
      title={label}
      className={`inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-agro-text)] hover:text-[var(--accent-agro-text)] transition-colors duration-200 min-w-[44px] min-h-[44px] ${
        compact ? 'px-2.5' : 'px-3'
      }`}
    >
      {isDark ? (
        <svg className="w-5 h-5 text-[var(--accent-harvest-text)] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
          />
        </svg>
      ) : (
        <svg className="w-5 h-5 text-[var(--accent-agro-text)] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
          />
        </svg>
      )}
      {!compact && (
        <span className="hidden lg:inline text-xs font-semibold tracking-wide">
          {mounted ? (isDark ? 'Claro' : 'Oscuro') : 'Tema'}
        </span>
      )}
    </button>
  );
};
