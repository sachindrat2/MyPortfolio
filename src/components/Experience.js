import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import { useI18n } from '../i18n';
import { useReveal, spotlightHandlers, SectionHeader, sectionSx } from './ui';
import './Experience.css';

/*
 * Edit freely. Dates are 'YYYY-MM'; end: null means "Present".
 * Role titles and bullet points live in i18n.js under experience.jobs (same order as here).
 */
const JOBS = [
  { company: null, place: 'japan', start: '2025-02', end: null, tags: ['Kotlin', 'Jetpack Compose', 'Python', 'FastAPI', 'React', 'OutSystems', 'OCR', 'Azure'] },
  { company: 'BitsKraft Technology Pvt. Ltd.', place: 'nepal', start: '2023-07', end: '2025-01', tags: ['Mobile', 'REST APIs', 'Performance'] },
  { company: 'Miracle Interface', place: 'nepal', start: '2022-02', end: '2023-07', tags: ['Flutter', 'Dart', 'Firebase', 'Localization', 'Offline-first'] },
  { company: 'Yellow Nepal Pvt. Ltd.', place: 'nepal', start: '2021-01', end: '2021-12', tags: ['Flutter', 'Fonepay', 'Fintech'] },
];

const EDUCATION = { school: 'Tribhuvan University', start: '2016-01', end: '2020-01' };

const parse = (ym) => { const [y, m] = ym.split('-').map(Number); return new Date(y, m - 1, 1); };

function useDates() {
  const { locale, t } = useI18n();
  const fmt = new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'short' });
  const range = (start, end) => `${fmt.format(parse(start))} – ${end ? fmt.format(parse(end)) : t.experience.present}`;
  const duration = (start, end) => {
    const a = parse(start);
    const b = end ? parse(end) : new Date();
    const months = Math.max(1, (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth()) + (end ? 1 : 0));
    return t.experience.duration(Math.floor(months / 12), months % 12);
  };
  return { range, duration };
}

const Experience = () => {
  const ref = useReveal();
  const { t } = useI18n();
  const { range, duration } = useDates();

  return (
    <Box id="experience" component="section" ref={ref} sx={sectionSx}>
      <Box sx={{ maxWidth: 900, mx: 'auto' }}>
        <SectionHeader eyebrow={t.experience.eyebrow} title={t.experience.title} subtitle={t.experience.subtitle} />

        <Box component="ol" className="timeline">
          {JOBS.map((job, i) => {
            const copy = t.experience.jobs[i];
            const current = !job.end;
            return (
              <Box component="li" key={`${job.start}-${i}`} className="timeline-item reveal" style={{ '--delay': `${i * 90}ms` }}>
                <span className={`timeline-dot ${current ? 'timeline-dot--live' : ''}`} aria-hidden><WorkOutlineIcon /></span>
                <Box className="spot-card" {...spotlightHandlers(3)} sx={{ p: { xs: 2.5, md: 3.5 } }}>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: 1, mb: 0.5 }}>
                    <Typography component="h3" sx={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.25rem' }}>
                      {copy.role}
                    </Typography>
                    <Typography sx={{ color: current ? 'var(--primary)' : 'var(--text-secondary)', fontSize: '0.88rem', fontWeight: 600, whiteSpace: 'nowrap' }}>
                      {range(job.start, job.end)}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1.5, color: 'var(--text-secondary)', fontSize: '0.9rem', mb: 2 }}>
                    {job.company && <Box component="span" sx={{ color: 'var(--text-primary)', fontWeight: 600 }}>{job.company}</Box>}
                    <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.4 }}>
                      <PlaceOutlinedIcon sx={{ fontSize: 16 }} />{t.experience.places[job.place]}
                    </Box>
                    <Box component="span" className="timeline-duration">{duration(job.start, job.end)}</Box>
                    {current && <Box component="span" className="timeline-now"><span className="status-dot" />{t.experience.now}</Box>}
                  </Box>
                  <Box component="ul" className="timeline-points">
                    {copy.points.map((p) => <li key={p}>{p}</li>)}
                  </Box>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mt: 2 }}>
                    {job.tags.map((tag) => (
                      <Box key={tag} component="span" sx={{ fontSize: '0.75rem', px: 1.2, py: 0.4, borderRadius: 999, border: '1px solid var(--border)', color: 'var(--text-secondary)' }}>
                        {tag}
                      </Box>
                    ))}
                  </Box>
                </Box>
              </Box>
            );
          })}

          {/* Education */}
          <Box component="li" className="timeline-item reveal" style={{ '--delay': `${JOBS.length * 90}ms` }}>
            <span className="timeline-dot" aria-hidden><SchoolOutlinedIcon /></span>
            <Box className="spot-card" {...spotlightHandlers(3)} sx={{ p: { xs: 2.5, md: 3.5 } }}>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: 1, mb: 0.5 }}>
                <Typography component="h3" sx={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.25rem' }}>
                  {t.experience.degree}
                </Typography>
                <Typography sx={{ color: 'var(--text-secondary)', fontSize: '0.88rem', fontWeight: 600, whiteSpace: 'nowrap' }}>
                  {range(EDUCATION.start, EDUCATION.end)}
                </Typography>
              </Box>
              <Typography sx={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '0.9rem' }}>{EDUCATION.school}</Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Experience;
