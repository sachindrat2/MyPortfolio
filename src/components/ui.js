import { useEffect, useRef } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

/** Adds `is-visible` to the element (and any `.reveal` children) when it scrolls into view. */
export function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    const targets = root.classList.contains('reveal') ? [root] : [];
    targets.push(...root.querySelectorAll('.reveal'));
    if (!('IntersectionObserver' in window)) {
      targets.forEach((t) => t.classList.add('is-visible'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  });
  return ref;
}

/** Mouse handlers that feed --mx / --my to a `.spot-card` and optionally tilt it. */
export function spotlightHandlers(tilt = 0) {
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return {
    onMouseMove: (e) => {
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--mx', `${x * 100}%`);
      el.style.setProperty('--my', `${y * 100}%`);
      if (tilt && !reduce) {
        el.style.transform = `perspective(900px) rotateX(${((0.5 - y) * tilt).toFixed(2)}deg) rotateY(${((x - 0.5) * tilt).toFixed(2)}deg) translateY(-4px)`;
      }
    },
    onMouseLeave: (e) => { e.currentTarget.style.transform = ''; },
  };
}

export function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <Box className="reveal" sx={{ textAlign: 'center', mb: { xs: 5, md: 7 } }}>
      <Typography sx={{ color: 'var(--primary)', fontWeight: 600, letterSpacing: 3, textTransform: 'uppercase', fontSize: '0.8rem', mb: 1.5 }}>
        <span className="eyebrow-line eyebrow-line--left" />{eyebrow}<span className="eyebrow-line eyebrow-line--right" />
      </Typography>
      <Typography component="h2" sx={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: { xs: '2.2rem', md: '3rem' }, lineHeight: 1.1, color: 'var(--text-primary)' }}>
        {title}
      </Typography>
      {subtitle && (
        <Typography sx={{ color: 'var(--text-secondary)', mt: 2, maxWidth: 620, mx: 'auto', fontSize: '1.05rem' }}>
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}

export const sectionSx = {
  position: 'relative',
  zIndex: 2,
  py: { xs: 10, md: 14 },
  px: { xs: 2, sm: 4 },
  scrollMarginTop: 80,
};
