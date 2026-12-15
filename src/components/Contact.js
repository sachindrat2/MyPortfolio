import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Snackbar from '@mui/material/Snackbar';
import Tooltip from '@mui/material/Tooltip';
import EmailIcon from '@mui/icons-material/Email';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import SendIcon from '@mui/icons-material/Send';
import { useI18n } from '../i18n';
import { burst } from './fx';
import { useReveal, spotlightHandlers, SectionHeader, sectionSx } from './ui';

const EMAIL = 'sachindrathakur570@gmail.com';

const CHANNELS = [
  { icon: <EmailIcon />, label: 'email', value: EMAIL, href: `mailto:${EMAIL}`, copy: true },
  { icon: <LinkedInIcon />, label: 'LinkedIn', value: 'sachindra-thakur', href: 'https://www.linkedin.com/in/sachindra-thakur-280077139/' },
  { icon: <GitHubIcon />, label: 'GitHub', value: '@sachindrat2', href: 'https://github.com/sachindrat2' },
];

const fieldSx = {
  '& .MuiOutlinedInput-root': {
    borderRadius: 3,
    bgcolor: 'var(--input-bg)',
    '& fieldset': { borderColor: 'var(--border)' },
    '&:hover fieldset': { borderColor: 'rgba(var(--primary-rgb), 0.4)' },
    '&.Mui-focused fieldset': { borderColor: 'var(--primary)' },
  },
  '& .MuiInputLabel-root': { color: 'var(--text-secondary)' },
};

const Contact = () => {
  const ref = useReveal();
  const { t } = useI18n();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [toast, setToast] = useState('');

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const burstFrom = (el) => { const r = el.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2); };

  const submit = (e) => {
    e.preventDefault();
    burstFrom(e.nativeEvent.submitter || e.currentTarget);
    const subject = encodeURIComponent(t.contact.subject(form.name));
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setToast(t.contact.opening);
  };

  const copyEmail = async (e) => {
    burstFrom(e.currentTarget);
    try { await navigator.clipboard.writeText(EMAIL); setToast(t.contact.copied); } catch { setToast(EMAIL); }
  };

  return (
    <Box id="contact" component="section" ref={ref} sx={sectionSx}>
      <Box sx={{ maxWidth: 1050, mx: 'auto' }}>
        <SectionHeader eyebrow={t.contact.eyebrow}
          title={<>{t.contact.titlePre}<span className="gradient-text serif-accent">{t.contact.titleHighlight}</span>{t.contact.titlePost}</>}
          subtitle={t.contact.subtitle} />

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1.4fr' }, gap: 3 }}>
          {/* Channels */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {CHANNELS.map((c, i) => (
              <Box key={c.href} className="spot-card reveal" style={{ '--delay': `${i * 90}ms` }} {...spotlightHandlers(4)}
                sx={{ p: 2.5, display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ width: 46, height: 46, borderRadius: 3, display: 'grid', placeItems: 'center', color: 'var(--primary)', background: 'rgba(var(--primary-rgb), 0.1)', border: '1px solid rgba(var(--primary-rgb), 0.22)', flexShrink: 0 }}>
                  {c.icon}
                </Box>
                <Box component="a" href={c.href} target="_blank" rel="noopener noreferrer" sx={{ flex: 1, minWidth: 0, textDecoration: 'none', color: 'inherit' }}>
                  <Typography sx={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>{c.label === 'email' ? t.contact.email : c.label}</Typography>
                  <Typography sx={{ fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.value}</Typography>
                </Box>
                {c.copy && (
                  <Tooltip title={t.contact.copy}>
                    <IconButton onClick={copyEmail} aria-label={t.contact.copy} sx={{ color: 'var(--text-secondary)', '&:hover': { color: 'var(--accent)' } }}>
                      <ContentCopyIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                )}
              </Box>
            ))}
          </Box>

          {/* Form */}
          <Box component="form" onSubmit={submit} className="spot-card reveal" style={{ '--delay': '150ms' }}
            sx={{ p: { xs: 3, md: 4 }, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
              <TextField label={t.contact.name} required value={form.name} onChange={update('name')} sx={fieldSx} />
              <TextField label={t.contact.yourEmail} type="email" required value={form.email} onChange={update('email')} sx={fieldSx} />
            </Box>
            <TextField label={t.contact.message} required multiline minRows={5} value={form.message} onChange={update('message')} sx={fieldSx}
              helperText={`${form.message.length}/1000`} inputProps={{ maxLength: 1000 }}
              FormHelperTextProps={{ sx: { textAlign: 'right', color: 'var(--text-secondary)' } }} />
            <Button type="submit" variant="contained" endIcon={<SendIcon />} className="btn-primary" sx={{ alignSelf: { xs: 'stretch', sm: 'flex-end' } }}>
              {t.contact.send}
            </Button>
          </Box>
        </Box>
      </Box>

      <Snackbar open={!!toast} autoHideDuration={2500} onClose={() => setToast('')} message={toast}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }} />
    </Box>
  );
};

export default Contact;
