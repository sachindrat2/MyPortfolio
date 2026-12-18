import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useI18n } from '../i18n';
import { useReveal, spotlightHandlers, SectionHeader, sectionSx } from './ui';

// Edit freely: these are the tools shown in the Skills section.
const SKILLS = [
  { name: 'Kotlin', group: 'Mobile', color: '#A97BFF' },
  { name: 'Jetpack Compose', group: 'Mobile', color: '#4285F4' },
  { name: 'Kotlin Multiplatform', group: 'Mobile', color: '#7F52FF' },
  { name: 'Compose Multiplatform', group: 'Mobile', color: '#087CFA' },
  { name: 'Android Native', group: 'Mobile', color: '#3DDC84' },
  { name: 'Flutter', group: 'Mobile', color: '#02569B' },
  { name: 'Dart', group: 'Mobile', color: '#00B4AB' },
  { name: 'Java', group: 'Mobile', color: '#b07219' },
  { name: 'MVVM', group: 'Architecture', color: '#7F52FF' },
  { name: 'Clean Architecture', group: 'Architecture', color: '#5B7DB1' },
  { name: 'BLoC', group: 'Architecture', color: '#02569B' },
  { name: 'React', group: 'Web', color: '#61DAFB' },
  { name: 'JavaScript', group: 'Web', color: '#f1e05a' },
  { name: 'HTML & CSS', group: 'Web', color: '#e34c26' },
  { name: 'Material UI', group: 'Web', color: '#007FFF' },
  { name: 'OutSystems', group: 'Enterprise', color: '#E1251B' },
  { name: 'Low-code development', group: 'Enterprise', color: '#F2A93B' },
  { name: 'Enterprise systems', group: 'Enterprise', color: '#5B7DB1' },
  { name: 'Handheld terminal apps', group: 'Enterprise', color: '#3DDC84' },
  { name: 'Barcode scanning', group: 'Enterprise', color: '#A39C92' },
  { name: 'OCR', group: 'Enterprise', color: '#4796E3' },
  { name: 'AI agent development', group: 'AI', color: '#FF5A43' },
  { name: 'Claude Code', group: 'AI', color: '#D97757' },
  { name: 'OpenAI Codex', group: 'AI', color: '#10A37F' },
  { name: 'Gemini', group: 'AI', color: '#4796E3' },
  { name: 'GitHub Copilot', group: 'AI', color: '#8957E5' },
  { name: 'LLM APIs', group: 'AI', color: '#F2A93B' },
  { name: 'Python', group: 'Backend', color: '#3572A5' },
  { name: 'FastAPI', group: 'Backend', color: '#009688' },
  { name: 'REST APIs', group: 'Backend', color: '#F2A93B' },
  { name: 'Firebase', group: 'Backend', color: '#FFCA28' },
  { name: 'Docker', group: 'Backend', color: '#2496ED' },
  { name: 'AWS', group: 'Backend', color: '#FF9900' },
  { name: 'Azure', group: 'Backend', color: '#0078D4' },
  { name: 'CI/CD', group: 'Backend', color: '#A39C92' },
  { name: 'Git & GitHub', group: 'Tools', color: '#F05032' },
  { name: 'Android Studio', group: 'Tools', color: '#3DDC84' },
  { name: 'Figma', group: 'Tools', color: '#F24E1E' },
];

const GROUPS = ['All', ...Array.from(new Set(SKILLS.map((s) => s.group)))];

const Skills = () => {
  const ref = useReveal();
  const { t } = useI18n();
  const [group, setGroup] = useState('All');

  return (
    <Box id="skills" component="section" ref={ref} sx={sectionSx}>
      <Box sx={{ maxWidth: 1000, mx: 'auto' }}>
        <SectionHeader eyebrow={t.skills.eyebrow} title={t.skills.title} subtitle={t.skills.subtitle} />

        {/* Segmented filter */}
        <Box className="reveal" sx={{ display: 'flex', justifyContent: 'center', mb: 5 }}>
          <Box role="tablist" sx={{ display: 'inline-flex', flexWrap: 'wrap', justifyContent: 'center', gap: 0.5, p: 0.6, borderRadius: 999, background: 'var(--glass)', border: '1px solid var(--border)' }}>
            {GROUPS.map((g) => (
              <Box key={g} component="button" role="tab" aria-selected={group === g} onClick={() => setGroup(g)}
                sx={{
                  border: 0, font: 'inherit', cursor: 'pointer', px: 2.2, py: 0.9, borderRadius: 999, fontSize: '0.92rem', fontWeight: 500,
                  color: group === g ? 'var(--on-primary)' : 'var(--text-secondary)',
                  background: group === g ? 'var(--primary)' : 'transparent',
                  transition: 'all 0.25s',
                  '&:hover': { color: group === g ? 'var(--on-primary)' : 'var(--text-primary)' },
                }}>
                {t.skills.groups[g] || g}
              </Box>
            ))}
          </Box>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)', md: 'repeat(4, 1fr)' }, gap: 2 }}>
          {SKILLS.map((s, i) => {
            const on = group === 'All' || s.group === group;
            return (
              <Box key={s.name} className="spot-card reveal" style={{ '--delay': `${(i % 8) * 50}ms` }} {...spotlightHandlers(8)}
                sx={{
                  p: 2.2, display: 'flex', alignItems: 'center', gap: 1.5,
                  opacity: on ? 1 : 0.18, filter: on ? 'none' : 'grayscale(1)', transition: 'opacity 0.35s, filter 0.35s, transform 0.25s, border-color 0.25s',
                  '&:hover .skill-dot': { boxShadow: `0 0 18px ${s.color}` },
                }}>
                <Box className="skill-dot" sx={{ width: 12, height: 12, borderRadius: '50%', flexShrink: 0, background: s.color, transition: 'box-shadow 0.3s' }} />
                <Box sx={{ minWidth: 0 }}>
                  <Typography sx={{ fontWeight: 600, fontSize: '0.98rem', lineHeight: 1.3 }}>{s.name}</Typography>
                  <Typography sx={{ color: 'var(--text-secondary)', fontSize: '0.76rem' }}>{t.skills.groups[s.group] || s.group}</Typography>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
};

export default Skills;
