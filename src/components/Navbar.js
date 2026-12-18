import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Drawer from '@mui/material/Drawer';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeToggle from './ThemeToggle';
import { useI18n } from '../i18n';

const navLinks = [
  { key: 'home', id: 'about' },
  { key: 'services', id: 'services' },
  { key: 'experience', id: 'experience' },
  { key: 'skills', id: 'skills' },
  { key: 'projects', id: 'projects' },
  { key: 'contact', id: 'contact' },
];

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

const linkSx = (active) => ({
  position: 'relative',
  px: 2,
  py: 1,
  borderRadius: 999,
  cursor: 'pointer',
  fontSize: '0.95rem',
  fontWeight: 500,
  color: active ? 'var(--on-primary)' : 'var(--text-secondary)',
  background: active ? 'var(--primary)' : 'transparent',
  transition: 'color 0.2s, background 0.25s',
  border: 0,
  font: 'inherit',
  '&:hover': { color: active ? 'var(--on-primary)' : 'var(--text-primary)' },
});

const Navbar = () => {
  const { t } = useI18n();
  const [active, setActive] = useState('about');
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? (h.scrollTop / max) * 100 : 0);
      setScrolled(h.scrollTop > 20);

      // Active = last section whose top has passed 40% of the viewport.
      let current = navLinks[0].id;
      navLinks.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = id;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <Box sx={{ position: 'fixed', top: 0, left: 0, height: 3, width: `${progress}%`, background: 'var(--gradient)', zIndex: 1300, transition: 'width 0.1s linear' }} />
      <Box component="header" sx={{ position: 'fixed', top: { xs: 12, sm: 18 }, left: 0, right: 0, zIndex: 1200, display: 'flex', justifyContent: 'center', px: 2, pointerEvents: 'none' }}>
        <Box
          component="nav"
          sx={{
            pointerEvents: 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            p: 0.75,
            pl: 2,
            width: { xs: '100%', md: 'auto' },
            justifyContent: 'space-between',
            borderRadius: 999,
            background: scrolled ? 'var(--glass-strong)' : 'var(--glass)',
            border: '1px solid var(--border)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            boxShadow: scrolled ? '0 10px 30px rgba(var(--shadow-rgb), 0.35)' : 'none',
            transition: 'background 0.3s, box-shadow 0.3s',
          }}
        >
          <Box component="button" onClick={() => scrollTo('about')}
            sx={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.15rem', mr: { md: 2 }, background: 'none', border: 0, cursor: 'pointer', p: 0 }}
            className="gradient-text" aria-label={t.nav.backToTop}>
            ST.
          </Box>
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5 }}>
            {navLinks.map((l) => (
              <Box key={l.id} component="button" onClick={() => scrollTo(l.id)} sx={linkSx(active === l.id)} aria-current={active === l.id ? 'true' : undefined}>
                {t.nav[l.key]}
              </Box>
            ))}
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, ml: { md: 1 } }}>
            <ThemeToggle />
            <LanguageSwitcher />
            <IconButton onClick={() => setDrawerOpen(true)} aria-label={t.nav.openMenu} sx={{ display: { md: 'none' }, color: 'var(--text-primary)' }}>
              <MenuIcon />
            </IconButton>
          </Box>
        </Box>
      </Box>

      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}
        PaperProps={{ sx: { width: 260, bgcolor: 'var(--glass-strong)', backgroundImage: 'none', backdropFilter: 'blur(14px)', borderLeft: '1px solid var(--border)', p: 2 } }}>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
          <IconButton onClick={() => setDrawerOpen(false)} aria-label={t.nav.closeMenu} sx={{ color: 'var(--text-primary)' }}><CloseIcon /></IconButton>
        </Box>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          {navLinks.map((l) => (
            <Box key={l.id} component="button" onClick={() => { setDrawerOpen(false); setTimeout(() => scrollTo(l.id), 150); }}
              sx={{ ...linkSx(active === l.id), textAlign: 'left', fontSize: '1.1rem', py: 1.5 }}>
              {t.nav[l.key]}
            </Box>
          ))}
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;
