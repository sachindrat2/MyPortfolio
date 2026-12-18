import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Fab from '@mui/material/Fab';
import Zoom from '@mui/material/Zoom';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import './App.css';
import AnimatedBackground from './components/AnimatedBackground';
import Navbar from './components/Navbar';
import About from './components/About';
import Services from './components/Services';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import { LanguageProvider, useI18n } from './i18n';
import { ThemeModeProvider } from './theme';
import { Preloader, CustomCursor, Marquee, burst } from './components/fx';

const TECH = ['Kotlin', 'Jetpack Compose', 'Kotlin Multiplatform', 'Flutter', 'Dart', 'Android', 'Compose Multiplatform', 'OutSystems', 'Handheld Terminals', 'React', 'Python', 'FastAPI', 'OCR', 'Claude Code', 'Codex', 'Gemini', 'Docker', 'AWS', 'Azure', 'Firebase', 'REST APIs'];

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
          <Experience />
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
    <ThemeModeProvider>
      <LanguageProvider>
        <Shell />
      </LanguageProvider>
    </ThemeModeProvider>
  );
}

export default App;
