import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import PhoneAndroidIcon from '@mui/icons-material/PhoneAndroid';
import LanguageIcon from '@mui/icons-material/Language';
import CloudSyncIcon from '@mui/icons-material/CloudSync';
import BrushIcon from '@mui/icons-material/Brush';
import { useReveal, spotlightHandlers, SectionHeader, sectionSx } from './ui';

const services = [
  {
    icon: <PhoneAndroidIcon />,
    title: 'Mobile App Development',
    description: 'Cross-platform and native mobile apps using Kotlin, Jetpack Compose, and Flutter. Scalable, performant, and beautiful.',
    tags: ['Android', 'iOS', 'KMP', 'Flutter'],
  },
  {
    icon: <LanguageIcon />,
    title: 'Web Development',
    description: 'Modern, responsive web applications with React, MUI, and best-in-class UI/UX.',
    tags: ['React', 'MUI', 'Responsive'],
  },
  {
    icon: <CloudSyncIcon />,
    title: 'API & Cloud Integration',
    description: 'Seamless integration of REST APIs, cloud services, and AI agents for intelligent, connected solutions.',
    tags: ['REST', 'Cloud', 'AI'],
  },
  {
    icon: <BrushIcon />,
    title: 'UI/UX Design',
    description: 'Clean, user-centric design with a focus on accessibility, performance, and security.',
    tags: ['Design systems', 'A11y', 'Motion'],
  },
];

const Services = () => {
  const ref = useReveal();
  return (
    <Box id="services" component="section" ref={ref} sx={sectionSx}>
      <Box sx={{ maxWidth: 1150, mx: 'auto' }}>
        <SectionHeader eyebrow="What I do" title="Services" subtitle="From idea to shipped product, across mobile, web, and cloud." />
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }, gap: 3 }}>
          {services.map((s, i) => (
            <Box key={s.title} className="spot-card reveal" style={{ '--delay': `${i * 90}ms` }} {...spotlightHandlers(6)}
              sx={{ p: 3.5, display: 'flex', flexDirection: 'column', '&:hover .svc-icon': { transform: 'rotate(-8deg) scale(1.1)' } }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
                <Box className="svc-icon" sx={{
                  width: 52, height: 52, borderRadius: 3, display: 'grid', placeItems: 'center', color: '#0a0e18',
                  background: 'linear-gradient(135deg, var(--primary), var(--secondary))', transition: 'transform 0.3s',
                }}>
                  {s.icon}
                </Box>
                <Typography sx={{ fontFamily: 'var(--font-display)', color: 'rgba(255,255,255,0.12)', fontWeight: 700, fontSize: '2rem', lineHeight: 1 }}>
                  0{i + 1}
                </Typography>
              </Box>
              <Typography component="h3" sx={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.25rem', mb: 1.5 }}>
                {s.title}
              </Typography>
              <Typography sx={{ color: 'var(--text-secondary)', lineHeight: 1.65, flex: 1 }}>{s.description}</Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mt: 2.5 }}>
                {s.tags.map((t) => (
                  <Box key={t} component="span" sx={{ fontSize: '0.75rem', px: 1.2, py: 0.4, borderRadius: 999, border: '1px solid var(--border)', color: 'var(--text-secondary)' }}>
                    {t}
                  </Box>
                ))}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default Services;
