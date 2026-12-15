import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

/*
 * "Vermilion & Ink" palette.
 * Colours live as CSS variables in index.css ([data-theme="dark"|"light"]);
 * this file only mirrors the key ones for MUI components and handles the toggle.
 */
export const PALETTES = {
  dark: {
    bg: '#0E0D0C', paper: '#171513', primary: '#FF5A43', secondary: '#FF9466',
    text: '#F3EEE6', textSecondary: '#A39C92', onPrimary: '#160B08',
  },
  light: {
    bg: '#F6F2EC', paper: '#FFFFFF', primary: '#C8301A', secondary: '#E8692E',
    text: '#17140F', textSecondary: '#5F5850', onPrimary: '#FFFFFF',
  },
};

const STORAGE_KEY = 'portfolio-theme';

function initialMode() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch (_) { /* storage blocked */ }
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

const ModeContext = createContext({ mode: 'dark', toggle: () => {} });

export function ThemeModeProvider({ children }) {
  const [mode, setMode] = useState(initialMode);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('theme-switching');
    root.dataset.theme = mode;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', PALETTES[mode].bg);
    const t = setTimeout(() => root.classList.remove('theme-switching'), 450);
    return () => clearTimeout(t);
  }, [mode]);

  // Follow the OS setting live, unless the visitor picked one themselves.
  useEffect(() => {
    const mq = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)');
    if (!mq || !mq.addEventListener) return undefined;
    const onChange = (e) => {
      try { if (localStorage.getItem(STORAGE_KEY)) return; } catch (_) { /* ignore */ }
      setMode(e.matches ? 'light' : 'dark');
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const toggle = () => setMode((m) => {
    const next = m === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(STORAGE_KEY, next); } catch (_) { /* ignore */ }
    return next;
  });

  const muiTheme = useMemo(() => {
    const p = PALETTES[mode];
    return createTheme({
      palette: {
        mode,
        background: { default: p.bg, paper: p.paper },
        primary: { main: p.primary, contrastText: p.onPrimary },
        secondary: { main: p.secondary },
        text: { primary: p.text, secondary: p.textSecondary },
      },
      typography: {
        fontFamily: "'Inter', 'Noto Sans JP', 'Noto Sans Devanagari', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      },
      shape: { borderRadius: 12 },
    });
  }, [mode]);

  const value = useMemo(() => ({ mode, toggle }), [mode]);

  return (
    <ModeContext.Provider value={value}>
      <ThemeProvider theme={muiTheme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ModeContext.Provider>
  );
}

export const useThemeMode = () => useContext(ModeContext);
