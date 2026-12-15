import { useEffect, useState } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import Fab from '@mui/material/Fab';
import Zoom from '@mui/material/Zoom';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import './App.css';
import AnimatedBackground from './components/AnimatedBackground';
import Navbar from './components/Navbar';
import About from './components/About';
import Services from './components/Services';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import { LanguageProvider, useI18n } from './i18n';
import { Preloader, CustomCursor, Marquee, burst } from './components/fx';

const TECH = ['Kotlin', 'Jetpack Compose', 'Kotlin Multiplatform', 'Flutter', 'Dart', 'Android', 'Compose Multiplatform', 'React', 'Firebase', 'REST APIs', 'Material UI', 'Figma'];

const theme = createTheme({
  palette: {
    mode: 'dark',
    background: { default: '#0a0e18', paper: '#111827' },
    primary: { main: '#6ea8ff' },
    secondary: { main: '#a78bfa' },
    warning: { main: '#ffd54f' },
    info: { main: '#4fc3f7' },
    text: { primary: '#e8eefc', secondary: '#9aa8c7' },
  },
  typography: {
    fontFamily: "'Inter', 'Noto Sans JP', 'Noto Sans Devanagari', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  },
  shape: { borderRadius: 12 },
});

function Shell() {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
      <div className="App">
        <Preloader />
        <CustomCursor />
        <AnimatedBackground />
        <Navbar />
        <main>
          <About />
          <Marquee items={TECH} />
          <Marquee items={[...TECH].reverse()} reverse speed={46} />
          <Services />
          <Skills />
          <Projects />
          <Contact />
        </main>

        <footer className="site-footer">
          <span>&copy; {new Date().getFullYear()} Sachindra Kr. Thakur</span>
          <span className="dot-sep">•</span>
          <span>{t.footer.builtWith}</span>
        </footer>

        {/* Floating actions */}
        <Box sx={{ position: 'fixed', right: { xs: 16, md: 28 }, bottom: { xs: 16, md: 28 }, zIndex: 1100, display: 'flex', flexDirection: 'column', gap: 1.5, alignItems: 'flex-end' }}>
          <Zoom in={scrolled}>
            <Fab size="small" aria-label={t.nav.backToTop} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              sx={{ bgcolor: 'var(--glass-strong)', color: 'var(--text-primary)', border: '1px solid var(--border)', backdropFilter: 'blur(10px)', '&:hover': { bgcolor: 'var(--muted)' } }}>
              <KeyboardArrowUpIcon />
            </Fab>
          </Zoom>
          <a href="mailto:sachindrathakur570@gmail.com" className="hire-btn" onClick={(e) => burst(e.clientX, e.clientY)}>
            <span className="status-dot" /> {t.footer.hire}
          </a>
        </Box>
      </div>
  );
}

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <LanguageProvider>
        <Shell />
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
