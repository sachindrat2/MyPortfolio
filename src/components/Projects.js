import { useEffect, useMemo, useRef, useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';
import Skeleton from '@mui/material/Skeleton';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Alert from '@mui/material/Alert';
import SearchIcon from '@mui/icons-material/Search';
import StarIcon from '@mui/icons-material/Star';
import CallSplitIcon from '@mui/icons-material/CallSplit';
import GitHubIcon from '@mui/icons-material/GitHub';
import LaunchIcon from '@mui/icons-material/Launch';
import CloseIcon from '@mui/icons-material/Close';
import PushPinIcon from '@mui/icons-material/PushPin';
import { useReveal, SectionHeader, sectionSx } from './ui';
import { useI18n } from '../i18n';
import { CountUp } from './fx';
import './Projects.css';

/* ------------------------------------------------------------------ */
/*  Settings: edit these                                              */
/* ------------------------------------------------------------------ */
const GITHUB_USER = 'sachindrat2';

// Repo names to pin at the top, in this order (case-insensitive).
const FEATURED = ['MyPortfolio'];

// Repo names you never want shown (e.g. profile README repo).
const HIDDEN = [GITHUB_USER];

const PAGE_SIZE = 9;
const CACHE_KEY = `gh-repos-${GITHUB_USER}`;
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 min, keeps us well under GitHub's 60 req/hr limit

const LANG_COLORS = {
  Kotlin: '#A97BFF', Java: '#b07219', JavaScript: '#f1e05a', TypeScript: '#3178c6',
  Dart: '#00B4AB', Swift: '#F05138', Python: '#3572A5', HTML: '#e34c26', CSS: '#563d7c',
  'C++': '#f34b7d', C: '#555555', 'C#': '#178600', Go: '#00ADD8', Rust: '#dea584',
  Shell: '#89e051', PHP: '#4F5D95', Ruby: '#701516', 'Objective-C': '#438eff', Vue: '#41b883',
};
const langColor = (l) => LANG_COLORS[l] || '#8b9bb4';

const prettyName = (name) => name.replace(/[-_]+/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2');

/* ------------------------------------------------------------------ */
/*  Data                                                              */
/* ------------------------------------------------------------------ */
function useGithubRepos() {
  const [state, setState] = useState({ repos: [], loading: true, error: null });

  useEffect(() => {
    let cancelled = false;
    try {
      const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null');
      if (cached && Date.now() - cached.t < CACHE_TTL_MS) {
        setState({ repos: cached.repos, loading: false, error: null });
        return undefined;
      }
    } catch (_) { /* ignore bad cache */ }

    fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`, {
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then(async (res) => {
        if (res.status === 403) throw Object.assign(new Error('rate'), { code: 'rate' });
        if (!res.ok) throw Object.assign(new Error('http'), { code: 'http', status: res.status });
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        const hidden = HIDDEN.map((h) => h.toLowerCase());
        const repos = data
          .filter((r) => !hidden.includes(r.name.toLowerCase()))
          .map((r) => ({
            id: r.id,
            name: r.name,
            description: r.description,
            url: r.html_url,
            homepage: r.homepage,
            language: r.language,
            topics: r.topics || [],
            stars: r.stargazers_count,
            forks: r.forks_count,
            fork: r.fork,
            archived: r.archived,
            updated: r.pushed_at || r.updated_at,
          }));
        try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), repos })); } catch (_) { /* quota */ }
        setState({ repos, loading: false, error: null });
      })
      .catch((err) => !cancelled && setState({ repos: [], loading: false, error: { code: err.code || 'http', status: err.status || err.message } }));

    return () => { cancelled = true; };
  }, []);

  return state;
}

/* ------------------------------------------------------------------ */
/*  Pieces                                                            */
/* ------------------------------------------------------------------ */
const glass = {
  background: 'var(--glass)',
  border: '1px solid var(--border)',
  backdropFilter: 'blur(12px)',
  WebkitBackdropFilter: 'blur(12px)',
  borderRadius: '20px',
};

function StatsStrip({ repos }) {
  const { t } = useI18n();
  const stars = repos.reduce((a, r) => a + r.stars, 0);
  const forks = repos.reduce((a, r) => a + r.forks, 0);
  const langCounts = repos.reduce((acc, r) => {
    if (r.language) acc[r.language] = (acc[r.language] || 0) + 1;
    return acc;
  }, {});
  const totalLang = Object.values(langCounts).reduce((a, b) => a + b, 0) || 1;
  const langs = Object.entries(langCounts).sort((a, b) => b[1] - a[1]).slice(0, 6);

  const stats = [
    { label: t.projects.stats.repos, value: repos.length },
    { label: t.projects.stats.stars, value: stars },
    { label: t.projects.stats.forks, value: forks },
    { label: t.projects.stats.languages, value: Object.keys(langCounts).length },
  ];

  return (
    <Box sx={{ ...glass, p: { xs: 2.5, md: 3 }, mb: 4 }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, gap: 2, mb: 3 }}>
        {stats.map((s) => (
          <Box key={s.label} sx={{ textAlign: 'center' }}>
            <Typography sx={{ fontSize: { xs: '1.8rem', md: '2.2rem' }, fontWeight: 800, color: 'var(--accent)', lineHeight: 1.1 }}>
              <CountUp value={s.value} />
            </Typography>
            <Typography sx={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{s.label}</Typography>
          </Box>
        ))}
      </Box>
      {langs.length > 0 && (
        <>
          <Box className="lang-bar" aria-hidden>
            {langs.map(([l, n]) => (
              <span key={l} style={{ width: `${(n / totalLang) * 100}%`, background: langColor(l) }} />
            ))}
          </Box>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mt: 1.5, justifyContent: 'center' }}>
            {langs.map(([l, n]) => (
              <Typography key={l} sx={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 0.75 }}>
                <span className="lang-dot" style={{ background: langColor(l) }} />
                {l} {Math.round((n / totalLang) * 100)}%
              </Typography>
            ))}
          </Box>
        </>
      )}
    </Box>
  );
}

function RepoCard({ repo, index, featured, onOpen, onTopic }) {
  const { t, timeAgo } = useI18n();
  const ref = useRef(null);

  // Subtle 3D tilt that follows the cursor.
  const onMove = (e) => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-6px)`;
    el.style.setProperty('--mx', `${(x + 0.5) * 100}%`);
    el.style.setProperty('--my', `${(y + 0.5) * 100}%`);
  };
  const onLeave = () => { if (ref.current) ref.current.style.transform = ''; };

  return (
    <Box
      ref={ref}
      className="repo-card"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={() => onOpen(repo)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onOpen(repo))}
      sx={{ ...glass, animationDelay: `${Math.min(index, 8) * 70}ms`, borderColor: featured ? 'rgba(var(--primary-rgb), 0.45)' : undefined }}
    >
      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, mb: 1 }}>
        <Typography component="h3" sx={{ fontWeight: 700, fontSize: '1.15rem', color: 'var(--text-primary)', flex: 1, wordBreak: 'break-word' }}>
          {prettyName(repo.name)}
        </Typography>
        {featured && (
          <Tooltip title={t.projects.featured}>
            <PushPinIcon sx={{ fontSize: 18, color: 'var(--accent)', mt: 0.3 }} />
          </Tooltip>
        )}
        {repo.fork && <Chip label={t.projects.fork} size="small" variant="outlined" sx={{ height: 20, color: 'var(--text-secondary)' }} />}
        {repo.archived && <Chip label={t.projects.archived} size="small" variant="outlined" sx={{ height: 20, color: 'var(--text-secondary)' }} />}
      </Box>

      <Typography sx={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.55, mb: 2, flex: 1 }}>
        {repo.description || t.projects.noDesc}
      </Typography>

      {repo.topics.length > 0 && (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mb: 2 }}>
          {repo.topics.slice(0, 5).map((t) => (
            <Chip
              key={t}
              label={t}
              size="small"
              onClick={(e) => { e.stopPropagation(); onTopic(t); }}
              sx={{ bgcolor: 'rgba(var(--primary-rgb), 0.15)', color: 'var(--primary)', fontSize: '0.75rem', height: 22 }}
            />
          ))}
        </Box>
      )}

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, color: 'var(--text-secondary)', fontSize: '0.85rem', flexWrap: 'wrap' }}>
        {repo.language && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
            <span className="lang-dot" style={{ background: langColor(repo.language) }} />
            {repo.language}
          </Box>
        )}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.4 }}><StarIcon sx={{ fontSize: 16 }} />{repo.stars}</Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.4 }}><CallSplitIcon sx={{ fontSize: 16 }} />{repo.forks}</Box>
        <Box sx={{ ml: 'auto' }}>{t.projects.updated(timeAgo(repo.updated))}</Box>
      </Box>

      <Box sx={{ display: 'flex', gap: 1, mt: 2 }} onClick={(e) => e.stopPropagation()}>
        <Button size="small" variant="outlined" startIcon={<GitHubIcon />} href={repo.url} target="_blank" rel="noopener noreferrer" sx={{ textTransform: 'none', borderRadius: 3 }}>
          {t.projects.code}
        </Button>
        {repo.homepage && (
          <Button size="small" variant="contained" startIcon={<LaunchIcon />} href={repo.homepage} target="_blank" rel="noopener noreferrer"
            sx={{ textTransform: 'none', borderRadius: 3, background: 'var(--primary)', color: 'var(--on-primary)', boxShadow: 'none' }}>
            {t.projects.demo}
          </Button>
        )}
      </Box>
    </Box>
  );
}

function ReadmeDialog({ repo, onClose }) {
  const { t } = useI18n();
  const [html, setHtml] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!repo) return undefined;
    let cancelled = false;
    setHtml(null);
    setError(null);
    const key = `gh-readme-${repo.name}`;
    const cached = sessionStorage.getItem(key);
    if (cached) { setHtml(cached); return undefined; }

    // GitHub renders (and sanitizes) the README to HTML for us.
    fetch(`https://api.github.com/repos/${GITHUB_USER}/${repo.name}/readme`, {
      headers: { Accept: 'application/vnd.github.html+json' },
    })
      .then((res) => {
        if (res.status === 404) throw Object.assign(new Error('none'), { code: 'none' });
        if (!res.ok) throw Object.assign(new Error('http'), { code: 'http', status: res.status });
        return res.text();
      })
      .then((text) => {
        if (cancelled) return;
        // Make relative image/link paths point at the repo.
        const base = `https://raw.githubusercontent.com/${GITHUB_USER}/${repo.name}/HEAD/`;
        const fixed = text
          .replace(/(<img[^>]+src=")(?!https?:|data:)\.?\/?([^"]+)"/g, `$1${base}$2"`)
          .replace(/(<a[^>]+href=")(?!https?:|#|mailto:)\.?\/?([^"]+)"/g, `$1${repo.url}/blob/HEAD/$2"`);
        try { sessionStorage.setItem(key, fixed); } catch (_) { /* quota */ }
        setHtml(fixed);
      })
      .catch((e) => !cancelled && setError({ code: e.code || 'http', status: e.status || e.message }));

    return () => { cancelled = true; };
  }, [repo]);

  return (
    <Dialog open={!!repo} onClose={onClose} maxWidth="md" fullWidth
      PaperProps={{ sx: { bgcolor: 'var(--bg-paper)', backgroundImage: 'none', border: '1px solid var(--border)', borderRadius: '20px' } }}>
      {repo && (
        <>
          <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1, pr: 6 }}>
            <GitHubIcon />
            <Box component="span" sx={{ fontWeight: 700 }}>{repo.name}</Box>
            <IconButton aria-label={t.projects.close} onClick={onClose} sx={{ position: 'absolute', right: 12, top: 12, color: 'var(--text-secondary)' }}>
              <CloseIcon />
            </IconButton>
          </DialogTitle>
          <DialogContent dividers sx={{ borderColor: 'rgba(var(--primary-rgb), 0.18)' }}>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
              <Button size="small" variant="outlined" startIcon={<GitHubIcon />} href={repo.url} target="_blank" rel="noopener noreferrer" sx={{ textTransform: 'none' }}>
                {t.projects.viewOnGithub}
              </Button>
              {repo.homepage && (
                <Button size="small" variant="contained" startIcon={<LaunchIcon />} href={repo.homepage} target="_blank" rel="noopener noreferrer" sx={{ textTransform: 'none' }}>
                  {t.projects.demo}
                </Button>
              )}
            </Box>
            {error && (
              <Alert severity="info" sx={{ bgcolor: 'var(--muted)' }}>
                {error.code === 'none' ? t.projects.noReadme : t.projects.readmeError(error.status)}
              </Alert>
            )}
            {!html && !error && (
              <>
                <Skeleton variant="text" height={40} width="60%" />
                <Skeleton variant="text" />
                <Skeleton variant="text" />
                <Skeleton variant="rectangular" height={160} sx={{ mt: 2, borderRadius: 2 }} />
              </>
            )}
            {html && <div className="readme" dangerouslySetInnerHTML={{ __html: html }} />}
          </DialogContent>
        </>
      )}
    </Dialog>
  );
}

/* ------------------------------------------------------------------ */
/*  Section                                                           */
/* ------------------------------------------------------------------ */
const Projects = () => {
  const { repos, loading, error } = useGithubRepos();
  const { t } = useI18n();
  const revealRef = useReveal();
  const [query, setQuery] = useState('');
  const [lang, setLang] = useState('All');
  const [sort, setSort] = useState('featured');
  const [showForks, setShowForks] = useState(false);
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [open, setOpen] = useState(null);

  const featuredSet = useMemo(() => new Set(FEATURED.map((f) => f.toLowerCase())), []);
  const base = useMemo(() => repos.filter((r) => showForks || !r.fork), [repos, showForks]);

  const languages = useMemo(() => {
    const counts = {};
    base.forEach((r) => { if (r.language) counts[r.language] = (counts[r.language] || 0) + 1; });
    return ['All', ...Object.keys(counts).sort((a, b) => counts[b] - counts[a])];
  }, [base]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = base.filter((r) =>
      (lang === 'All' || r.language === lang) &&
      (!q || r.name.toLowerCase().includes(q) || (r.description || '').toLowerCase().includes(q) || r.topics.some((t) => t.includes(q))));

    const byUpdated = (a, b) => new Date(b.updated) - new Date(a.updated);
    const sorters = {
      featured: (a, b) => {
        const fa = FEATURED.findIndex((f) => f.toLowerCase() === a.name.toLowerCase());
        const fb = FEATURED.findIndex((f) => f.toLowerCase() === b.name.toLowerCase());
        if (fa !== -1 || fb !== -1) return (fa === -1 ? 999 : fa) - (fb === -1 ? 999 : fb);
        return b.stars - a.stars || byUpdated(a, b);
      },
      updated: byUpdated,
      stars: (a, b) => b.stars - a.stars || byUpdated(a, b),
      name: (a, b) => a.name.localeCompare(b.name),
    };
    list = [...list].sort(sorters[sort]);
    return list;
  }, [base, query, lang, sort]);

  // Reset paging whenever the filter changes.
  useEffect(() => { setVisible(PAGE_SIZE); }, [query, lang, sort, showForks]);

  const shown = filtered.slice(0, visible);

  return (
    <Box id="projects" component="section" ref={revealRef} sx={sectionSx}>
      <Box sx={{ maxWidth: 1150, mx: 'auto' }}>
        <SectionHeader
          eyebrow={t.projects.eyebrow}
          title={t.projects.title}
          subtitle={<>
            {t.projects.subtitlePre}
            <a href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>
              github.com/{GITHUB_USER}
            </a>
            {t.projects.subtitlePost}
          </>}
        />

        {!loading && !error && <StatsStrip repos={base} />}

        {/* Controls */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center', mb: 2 }}>
          <TextField
            size="small"
            placeholder={t.projects.search}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            sx={{ flex: '1 1 260px', '& .MuiOutlinedInput-root': { bgcolor: 'var(--glass)', borderRadius: 3 } }}
            InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon sx={{ color: 'var(--text-secondary)' }} /></InputAdornment> }}
          />
          <Select size="small" value={sort} onChange={(e) => setSort(e.target.value)}
            sx={{ minWidth: 170, bgcolor: 'var(--glass)', borderRadius: 3 }}>
            <MenuItem value="featured">{t.projects.sort.featured}</MenuItem>
            <MenuItem value="updated">{t.projects.sort.updated}</MenuItem>
            <MenuItem value="stars">{t.projects.sort.stars}</MenuItem>
            <MenuItem value="name">{t.projects.sort.name}</MenuItem>
          </Select>
          <FormControlLabel
            control={<Switch checked={showForks} onChange={(e) => setShowForks(e.target.checked)} />}
            label={t.projects.showForks}
            sx={{ color: 'var(--text-secondary)', mr: 0 }}
          />
        </Box>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 4 }}>
          {languages.map((l) => (
            <Chip
              key={l}
              label={l === 'All' ? t.projects.all : l}
              onClick={() => setLang(l)}
              icon={l !== 'All' ? <span className="lang-dot" style={{ background: langColor(l), marginLeft: 8 }} /> : undefined}
              variant={lang === l ? 'filled' : 'outlined'}
              color={lang === l ? 'primary' : 'default'}
              sx={{ color: lang === l ? 'var(--on-primary)' : 'var(--text-secondary)', borderColor: 'rgba(var(--primary-rgb), 0.3)' }}
            />
          ))}
        </Box>

        {error && (
          <Alert severity="warning" sx={{ mb: 3 }}
            action={<Button color="inherit" size="small" href={`https://github.com/${GITHUB_USER}?tab=repositories`} target="_blank" rel="noopener noreferrer">{t.projects.openGithub}</Button>}>
            {error.code === 'rate' ? t.projects.rateLimit : t.projects.fetchError(error.status)}
          </Alert>
        )}

        <Box className="repo-grid">
          {loading && Array.from({ length: 6 }).map((_, i) => (
            <Box key={i} sx={{ ...glass, p: 3, minHeight: 220 }}>
              <Skeleton variant="text" width="60%" height={32} />
              <Skeleton variant="text" />
              <Skeleton variant="text" width="80%" />
              <Skeleton variant="rounded" width="40%" height={22} sx={{ mt: 2 }} />
            </Box>
          ))}
          {shown.map((r, i) => (
            <RepoCard
              key={r.id}
              repo={r}
              index={i}
              featured={featuredSet.has(r.name.toLowerCase())}
              onOpen={setOpen}
              onTopic={setQuery}
            />
          ))}
        </Box>

        {!loading && !error && filtered.length === 0 && (
          <Typography align="center" sx={{ color: 'var(--text-secondary)', mt: 4 }}>
            {t.projects.nothing(query.trim())}{' '}
            <Button size="small" onClick={() => { setQuery(''); setLang('All'); }}>{t.projects.clear}</Button>
          </Typography>
        )}

        {visible < filtered.length && (
          <Box sx={{ textAlign: 'center', mt: 4 }}>
            <Button variant="outlined" onClick={() => setVisible((v) => v + PAGE_SIZE)} sx={{ borderRadius: 4, px: 4, textTransform: 'none' }}>
              {t.projects.more(filtered.length - visible)}
            </Button>
          </Box>
        )}
      </Box>

      <ReadmeDialog repo={open} onClose={() => setOpen(null)} />
    </Box>
  );
};

export default Projects;
