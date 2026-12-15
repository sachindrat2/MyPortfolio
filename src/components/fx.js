/*
 * Animation & micro-interaction helpers. No extra dependencies.
 * Everything here respects `prefers-reduced-motion` and skips heavy effects on touch devices.
 */
import { useEffect, useRef, useState } from 'react';
import './fx.css';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouch = () => typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;

/* ---------------------------------------------------------------- */
/*  Intro loader (once per browser session)                          */
/* ---------------------------------------------------------------- */
export function Preloader() {
  const [phase, setPhase] = useState(() => {
    try { return sessionStorage.getItem('intro-seen') || prefersReducedMotion() ? 'done' : 'show'; } catch { return 'done'; }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('intro-active', phase === 'show');
    if (phase !== 'show') return undefined;
    document.body.style.overflow = 'hidden';
    const t1 = setTimeout(() => setPhase('leave'), 1400);
    const t2 = setTimeout(() => {
      setPhase('done');
      document.body.style.overflow = '';
      try { sessionStorage.setItem('intro-seen', '1'); } catch { /* ignore */ }
    }, 2100);
    return () => { clearTimeout(t1); clearTimeout(t2); document.body.style.overflow = ''; };
  }, [phase]);

  if (phase === 'done') return null;
  return (
    <div className={`preloader ${phase === 'leave' ? 'preloader--leave' : ''}`} aria-hidden>
      <svg viewBox="0 0 120 60" className="preloader-logo">
        <defs>
          <linearGradient id="pl-grad" x1="0" x2="1">
            <stop offset="0%" style={{ stopColor: 'var(--primary)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--secondary)' }} />
          </linearGradient>
        </defs>
        <text x="50%" y="50%" dominantBaseline="central" textAnchor="middle">ST.</text>
      </svg>
      <div className="preloader-bar"><span /></div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/*  Custom cursor: dot + trailing ring that grows over clickables    */
/* ---------------------------------------------------------------- */
export function CustomCursor() {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    if (isTouch() || prefersReducedMotion()) return undefined;
    document.documentElement.classList.add('has-custom-cursor');
    let x = -100, y = -100, rx = -100, ry = -100, frame;

    const move = (e) => {
      x = e.clientX; y = e.clientY;
      if (dot.current) dot.current.style.transform = `translate(${x}px, ${y}px)`;
      const hot = e.target.closest('a, button, [role="button"], input, textarea, select, .MuiChip-root, .MuiSelect-select');
      ring.current?.classList.toggle('cursor-ring--hover', !!hot);
    };
    const down = () => ring.current?.classList.add('cursor-ring--down');
    const up = () => ring.current?.classList.remove('cursor-ring--down');
    const leave = () => { ring.current?.classList.add('cursor--hidden'); dot.current?.classList.add('cursor--hidden'); };
    const enter = () => { ring.current?.classList.remove('cursor--hidden'); dot.current?.classList.remove('cursor--hidden'); };
    const loop = () => {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate(${rx}px, ${ry}px)`;
      frame = requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', move);
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    document.addEventListener('mouseleave', leave);
    document.addEventListener('mouseenter', enter);
    frame = requestAnimationFrame(loop);
    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      document.removeEventListener('mouseleave', leave);
      document.removeEventListener('mouseenter', enter);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden />
      <div ref={dot} className="cursor-dot" aria-hidden />
    </>
  );
}

/* ---------------------------------------------------------------- */
/*  Particle constellation (canvas) that reacts to the mouse         */
/* ---------------------------------------------------------------- */
export function ParticleField({ density = 0.00009, linkDistance = 130 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion()) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    // Colours come from the theme tokens, so particles follow dark/light mode.
    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      return [cs.getPropertyValue('--primary-rgb'), cs.getPropertyValue('--secondary-rgb'), cs.getPropertyValue('--fg-rgb')]
        .map((v) => v.trim().replace(/\s+/g, '') || '255,90,67');
    };
    let colors = readColors();
    const recolor = () => { colors = readColors(); particles.forEach((p, i) => { p.c = colors[i % 3 === 0 ? 2 : i % 2]; }); };
    const themeObserver = new MutationObserver(recolor);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    let w = 0, h = 0, particles = [], frame, visible = true;
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(24, Math.min(110, Math.floor(w * h * density * (isTouch() ? 0.5 : 1))));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.8 + 0.6, c: '',
      }));
      recolor();
    };

    const tick = () => {
      frame = requestAnimationFrame(tick);
      if (!visible) return;
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        // gentle repel from cursor
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 120 * 120) { const f = (1 - Math.sqrt(d2) / 120) * 0.6; p.vx += (dx / 120) * f; p.vy += (dy / 120) * f; }
        p.vx *= 0.97; p.vy *= 0.97;
        p.vx += (Math.random() - 0.5) * 0.02; p.vy += (Math.random() - 0.5) * 0.02;
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0; if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
      }
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j], dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy);
          if (d < linkDistance) {
            ctx.strokeStyle = `rgba(${a.c},${(1 - d / linkDistance) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        // link to cursor
        const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (md < 170) {
          ctx.strokeStyle = `rgba(${a.c},${(1 - md / 170) * 0.5})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
        ctx.fillStyle = `rgba(${a.c},0.85)`;
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
      }
    };

    const onMove = (e) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999; };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting && !document.hidden; });
    const onVis = () => { visible = !document.hidden; };

    resize();
    io.observe(canvas);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('visibilitychange', onVis);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      themeObserver.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [density, linkDistance]);

  return <canvas ref={canvasRef} className="particle-field" aria-hidden />;
}

/* ---------------------------------------------------------------- */
/*  Letter-by-letter text with a hover wave                          */
/* ---------------------------------------------------------------- */
export function SplitText({ text, className = '', delay = 0 }) {
  if (!text) return null;
  // Devanagari letters combine (e.g. स + ् + त + े = स्ते), so animate whole words there.
  const pieces = /[\u0900-\u097F]/.test(text) ? text.split(/(\s+)/).filter(Boolean) : Array.from(text);
  return (
    <span className={`split-text ${className}`}>
      <span className="sr-only">{text}</span>
      {pieces.map((ch, i) => (
        <span key={i} aria-hidden className="split-char" style={{ '--i': i, '--d': `${delay}ms` }}>
          {/^\s+$/.test(ch) ? '\u00a0' : ch}
        </span>
      ))}
    </span>
  );
}

/* ---------------------------------------------------------------- */
/*  Magnetic hover: element leans toward the cursor                  */
/* ---------------------------------------------------------------- */
export function magnetic(strength = 0.3) {
  return {
    onMouseMove: (e) => {
      if (isTouch() || prefersReducedMotion()) return;
      const el = e.currentTarget, r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
    },
    onMouseLeave: (e) => { e.currentTarget.style.transform = ''; },
  };
}

/* ---------------------------------------------------------------- */
/*  Number that counts up when scrolled into view                    */
/* ---------------------------------------------------------------- */
export function CountUp({ value, duration = 1200 }) {
  const ref = useRef(null);
  const [n, setN] = useState(prefersReducedMotion() ? value : 0);

  useEffect(() => {
    if (prefersReducedMotion()) { setN(value); return undefined; }
    let frame;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - start) / duration);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }, { threshold: 0.4 });
    if (ref.current) io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, [value, duration]);

  return <span ref={ref}>{n}</span>;
}

/* ---------------------------------------------------------------- */
/*  Infinite marquee strip                                           */
/* ---------------------------------------------------------------- */
export function Marquee({ items, reverse = false, speed = 38 }) {
  const row = [...items, ...items];
  return (
    <div className={`marquee ${reverse ? 'marquee--reverse' : ''}`} style={{ '--speed': `${speed}s` }}>
      <div className="marquee-track">
        {row.map((it, i) => (
          <span key={i} className="marquee-item" aria-hidden={i >= items.length}>
            <span className="marquee-star">✦</span>{it}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/*  Confetti burst from a point (e.g. on click)                      */
/* ---------------------------------------------------------------- */
export function burst(x, y, count = 26) {
  if (prefersReducedMotion()) return;
  const colors = ['var(--primary)', 'var(--secondary)', 'var(--accent)', 'var(--text-primary)', '#F2A93B'];
  const layer = document.createElement('div');
  layer.className = 'burst-layer';
  document.body.appendChild(layer);
  for (let i = 0; i < count; i++) {
    const s = document.createElement('span');
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
    const dist = 60 + Math.random() * 90;
    s.className = 'burst-piece';
    s.style.left = `${x}px`;
    s.style.top = `${y}px`;
    s.style.background = colors[i % colors.length];
    s.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
    s.style.setProperty('--ty', `${Math.sin(angle) * dist + 40}px`);
    s.style.setProperty('--rot', `${Math.random() * 720 - 360}deg`);
    if (i % 3 === 0) s.style.borderRadius = '50%';
    layer.appendChild(s);
  }
  setTimeout(() => layer.remove(), 1100);
}

/* ---------------------------------------------------------------- */
/*  Parallax: translate an element as the page scrolls               */
/* ---------------------------------------------------------------- */
export function useParallax(speed = 0.15) {
  const ref = useRef(null);
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    let frame;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (ref.current) ref.current.style.transform = `translate3d(0, ${window.scrollY * speed}px, 0)`;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); };
  }, [speed]);
  return ref;
}
