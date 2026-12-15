import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import PhoneAndroidIcon from '@mui/icons-material/PhoneAndroid';
import LanguageIcon from '@mui/icons-material/Language';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import BrushIcon from '@mui/icons-material/Brush';
import ApartmentIcon from '@mui/icons-material/Apartment';
import QrCodeScannerIcon from '@mui/icons-material/QrCodeScanner';
import { useI18n } from '../i18n';
import { useReveal, spotlightHandlers, SectionHeader, sectionSx } from './ui';

const services = [
  {
    icon: <PhoneAndroidIcon />,
    tags: ['Android', 'iOS', 'KMP', 'Flutter'],
  },
  {
    icon: <ApartmentIcon />,
    tags: ['OutSystems', 'Low-code', 'Integrations'],
  },
  {
    icon: <QrCodeScannerIcon />,
    tags: ['Android', 'Barcode', 'Offline-first'],
  },
  {
    icon: <LanguageIcon />,
    tags: ['React', 'MUI', 'Responsive'],
  },
  {
    icon: <AutoAwesomeIcon />,
    tags: ['Claude Code', 'Codex', 'Gemini', 'Docker', 'AWS', 'Azure'],
  },
  {
    icon: <BrushIcon />,
    tags: ['Design systems', 'A11y', 'Motion'],
  },
];

const Services = () => {
  const ref = useReveal();
  const { t } = useI18n();
  return (
    <Box id="services" component="section" ref={ref} sx={sectionSx}>
      <Box sx={{ maxWidth: 1150, mx: 'auto' }}>
        <SectionHeader eyebrow={t.services.eyebrow} title={t.services.title} subtitle={t.services.subtitle} />
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }, gap: 3 }}>
          {services.map((s, i) => (
            <Box key={i} className="spot-card reveal" style={{ '--delay': `${i * 90}ms` }} {...spotlightHandlers(6)}
              sx={{ p: 3.5, display: 'flex', flexDirection: 'column', '&:hover .svc-icon': { transform: 'rotate(-8deg) scale(1.1)' } }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
                <Box className="svc-icon" sx={{
                  width: 52, height: 52, borderRadius: 3, display: 'grid', placeItems: 'center', color: 'var(--primary)',
                  background: 'rgba(var(--primary-rgb), 0.1)', border: '1px solid rgba(var(--primary-rgb), 0.22)', transition: 'transform 0.3s',
                }}>
                  {s.icon}
                </Box>
                <Typography sx={{ fontFamily: 'var(--font-display)', color: 'rgba(var(--fg-rgb), 0.12)', fontWeight: 700, fontSize: '2rem', lineHeight: 1 }}>
                  0{i + 1}
                </Typography>
              </Box>
              <Typography component="h3" sx={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.25rem', mb: 1.5 }}>
                {t.services.items[i].title}
              </Typography>
              <Typography sx={{ color: 'var(--text-secondary)', lineHeight: 1.65, flex: 1 }}>{t.services.items[i].description}</Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mt: 2.5 }}>
                {s.tags.map((tag) => (
                  <Box key={tag} component="span" sx={{ fontSize: '0.75rem', px: 1.2, py: 0.4, borderRadius: 999, border: '1px solid var(--border)', color: 'var(--text-secondary)' }}>
                    {tag}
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
