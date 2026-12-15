'use client';

import { useTheme } from '@/hooks/useTheme';

export function ThemeToggle() {
  const { theme, toggleTheme, mounted } = useTheme();

  if (!mounted) {
    return (
      <button className="w-10 h-10 rounded-xl bg-dark-100 dark:bg-dark-800 animate-pulse" aria-hidden="true" />
    );
  }

  return (
    <button
      onClick={toggleTheme}
      className="relative w-10 h-10 rounded-xl bg-dark-100 dark:bg-dark-800 border border-dark-200 dark:border-dark-700 flex items-center justify-center hover:bg-dark-200 dark:hover:bg-dark-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-dark-900"
      aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
      aria-pressed={theme === 'dark'}
    >
      <span className="sr-only">{theme === 'light' ? 'Dark mode' : 'Light mode'}</span>
      <svg
        className="w-5 h-5 text-dark-600 dark:text-dark-400 transition-transform duration-300 rotate-0 scale-100"
        style={{ transform: theme === 'dark' ? 'rotate(90deg) scale(0)' : 'rotate(0) scale(1)' }}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
      <svg
        className="absolute w-5 h-5 text-dark-600 dark:text-dark-400 transition-transform duration-300 rotate-90 scale-0"
        style={{ transform: theme === 'dark' ? 'rotate(0) scale(1)' : 'rotate(-90deg) scale(0)' }}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
      </svg>
    </button>
  );
}