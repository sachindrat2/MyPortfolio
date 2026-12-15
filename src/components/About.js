import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import EmailIcon from '@mui/icons-material/Email';
import DownloadIcon from '@mui/icons-material/Download';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { useReveal, spotlightHandlers } from './ui';
import { useI18n } from '../i18n';
import { ParticleField, SplitText, magnetic } from './fx';
import './About.css';

const PUBLIC = process.env.PUBLIC_URL || '';

const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/sachindrat2', icon: <GitHubIcon /> },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sachindra-thakur-280077139/', icon: <LinkedInIcon /> },
  { label: 'Email', href: 'mailto:sachindrathakur570@gmail.com', icon: <EmailIcon /> },
];

const BADGES = [
  { label: 'Kotlin', top: '8%', left: '-12%', delay: '0s' },
  { label: 'Jetpack Compose', top: '72%', left: '-18%', delay: '1.2s' },
  { label: 'Flutter', top: '18%', right: '-14%', delay: '0.6s' },
  { label: 'KMP', top: '82%', right: '-8%', delay: '1.8s' },
];

function useTypewriter(words, speed = 70, pause = 1600) {
  const [text, setText] = useState('');
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);

  // Restart cleanly when the language (and so the word list) changes.
  useEffect(() => { setText(''); setI(0); setDeleting(false); }, [words]);

  useEffect(() => {
    const word = words[i % words.length];
    let t;
    if (!deleting && text === word) t = setTimeout(() => setDeleting(true), pause);
    else if (deleting && text === '') { setDeleting(false); setI((n) => n + 1); }
    else t = setTimeout(() => setText(word.slice(0, text.length + (deleting ? -1 : 1))), deleting ? speed / 2 : speed);
    return () => clearTimeout(t);
  }, [text, deleting, i, words, speed, pause]);

  return text;
}

const About = () => {
  const ref = useReveal();
  const { t } = useI18n();
  const role = useTypewriter(t.hero.roles);
  const [showMore, setShowMore] = useState(false);

  return (
    <Box id="about" ref={ref} component="section"
      sx={{ position: 'relative', zIndex: 2, minHeight: '100vh', display: 'flex', alignItems: 'center', px: { xs: 2, sm: 4 }, pt: { xs: 14, md: 10 }, pb: 8 }}>
      <ParticleField />
      <Box sx={{ position: 'relative', zIndex: 1, maxWidth: 1150, mx: 'auto', width: '100%', display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.25fr 1fr' }, gap: { xs: 8, md: 6 }, alignItems: 'center' }}>
        {/* Text */}
        <Box sx={{ textAlign: { xs: 'center', md: 'left' }, order: { xs: 2, md: 1 } }}>
          <Box className="reveal status-pill" sx={{ mx: { xs: 'auto', md: 0 } }}>
            <span className="status-dot" /> {t.hero.status}
          </Box>

          <Typography component="h1"
            sx={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: { xs: '2.6rem', sm: '3.4rem', md: '4.2rem' }, lineHeight: 1.05, mt: 3, mb: 2 }}>
            {/* key={lang text} replays the letter animation when the language changes */}
            <SplitText key={t.hero.pre} text={t.hero.pre} delay={100} />
            <SplitText text="Sachindra" className="gradient-text serif-accent latin" delay={100 + t.hero.pre.length * 45} />
            <br />
            <SplitText text="Kr. Thakur" delay={500 + t.hero.pre.length * 45} />
            <SplitText key={t.hero.post} text={t.hero.post} delay={950 + t.hero.pre.length * 45} />
          </Typography>

          <Box className="reveal position-badge" style={{ '--delay': '140ms' }} sx={{ mx: { xs: 'auto', md: 0 } }}>
            {t.hero.position}
          </Box>

          <Typography className="reveal" style={{ '--delay': '160ms' }}
            sx={{ fontFamily: 'var(--font-display)', fontSize: { xs: '1.3rem', md: '1.6rem' }, color: 'var(--text-secondary)', mt: 2, mb: 3, minHeight: '2.2em' }}>
            <span style={{ color: 'var(--text-primary)' }}>{role}</span>
            <span className="caret" aria-hidden>|</span>
          </Typography>

          <Typography className="reveal" style={{ '--delay': '240ms' }}
            sx={{ color: 'var(--text-secondary)', fontSize: '1.08rem', lineHeight: 1.75, maxWidth: 560, mx: { xs: 'auto', md: 0 } }}>
            {t.hero.intro}
          </Typography>
          <Box sx={{ display: 'grid', gridTemplateRows: showMore ? '1fr' : '0fr', transition: 'grid-template-rows 0.4s ease' }}>
            <Typography sx={{ overflow: 'hidden', color: 'var(--text-secondary)', fontSize: '1.08rem', lineHeight: 1.75, maxWidth: 560, mx: { xs: 'auto', md: 0 }, pt: showMore ? 2 : 0 }}>
              {t.hero.more}
            </Typography>
          </Box>
          <Button onClick={() => setShowMore((v) => !v)} size="small" sx={{ textTransform: 'none', mt: 1, color: 'var(--primary)', px: 0 }}>
            {showMore ? t.hero.showLess : t.hero.showMore}
          </Button>

          <Box className="reveal" style={{ '--delay': '320ms' }}
            sx={{ display: 'flex', gap: 2, mt: 4, flexWrap: 'wrap', justifyContent: { xs: 'center', md: 'flex-start' } }}>
            <Button variant="contained" endIcon={<ArrowForwardIcon />} onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary magnetic" {...magnetic(0.25)}>
              {t.hero.viewWork}
            </Button>
            <Button variant="outlined" startIcon={<DownloadIcon />} href={`${PUBLIC}/cv.pdf`} download className="btn-ghost magnetic" {...magnetic(0.25)}>
              {t.hero.cv}
            </Button>
          </Box>

          <Box className="reveal" style={{ '--delay': '400ms' }}
            sx={{ display: 'flex', gap: 1.5, mt: 4, justifyContent: { xs: 'center', md: 'flex-start' } }}>
            {SOCIALS.map((s) => (
              <Tooltip key={s.label} title={s.label === 'Email' ? t.contact.email : s.label}>
                <IconButton component="a" href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="social-btn magnetic" {...magnetic(0.4)}>
                  {s.icon}
                </IconButton>
              </Tooltip>
            ))}
          </Box>
        </Box>

        {/* Photo */}
        <Box className="reveal" style={{ '--delay': '200ms' }} sx={{ order: { xs: 1, md: 2 }, display: 'flex', justifyContent: 'center' }}>
          <Box className="photo-wrap" {...spotlightHandlers(10)}>
            <div className="photo-ring" />
            <Box component="img" src={`${PUBLIC}/assets/profile.jpg`} alt="Sachindra Kr. Thakur" className="photo" />
            {BADGES.map((b) => (
              <span key={b.label} className="float-badge" style={{ top: b.top, left: b.left, right: b.right, animationDelay: b.delay }}>
                {b.label}
              </span>
            ))}
          </Box>
        </Box>
      </Box>

      <Box component="button" aria-label={t.hero.scroll} className="scroll-cue"
        onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}>
        <KeyboardArrowDownIcon />
      </Box>
    </Box>
  );
};

export default About;
