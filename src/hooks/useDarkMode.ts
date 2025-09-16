import { useEffect, useState } from 'react';
import { THEME } from '../config';

export function useDarkMode() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Get stored preference or default to system
    const stored = localStorage.getItem(THEME.STORAGE_KEY);
    const preference = stored || THEME.MODES.SYSTEM;
    
    const isDark = preference === THEME.MODES.DARK || 
      (preference === THEME.MODES.SYSTEM && 
       window.matchMedia('(prefers-color-scheme: dark)').matches);
    
    setIsDarkMode(isDark);
    updateDOM(isDark);
  }, []);

  const updateDOM = (isDark: boolean) => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  };

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    localStorage.setItem(THEME.STORAGE_KEY, newMode ? THEME.MODES.DARK : THEME.MODES.LIGHT);
    updateDOM(newMode);
  };

  const setSystemPreference = () => {
    const systemIsDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setIsDarkMode(systemIsDark);
    localStorage.setItem(THEME.STORAGE_KEY, THEME.MODES.SYSTEM);
    updateDOM(systemIsDark);
  };

  // Listen for system preference changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      const stored = localStorage.getItem(THEME.STORAGE_KEY);
      if (stored === THEME.MODES.SYSTEM || !stored) {
        setIsDarkMode(e.matches);
        updateDOM(e.matches);
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return {
    isDarkMode,
    toggleDarkMode,
    setSystemPreference,
    mounted
  };
}