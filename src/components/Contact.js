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
import { useReveal, spotlightHandlers, SectionHeader, sectionSx } from './ui';

const EMAIL = 'sachindrathakur570@gmail.com';

const CHANNELS = [
  { icon: <EmailIcon />, label: 'Email', value: EMAIL, href: `mailto:${EMAIL}`, copy: true },
  { icon: <LinkedInIcon />, label: 'LinkedIn', value: 'sachindra-thakur', href: 'https://www.linkedin.com/in/sachindra-thakur-280077139/' },
  { icon: <GitHubIcon />, label: 'GitHub', value: '@sachindrat2', href: 'https://github.com/sachindrat2' },
];

const fieldSx = {
  '& .MuiOutlinedInput-root': {
    borderRadius: 3,
    bgcolor: 'rgba(10,14,24,0.5)',
    '& fieldset': { borderColor: 'var(--border)' },
    '&:hover fieldset': { borderColor: 'rgba(110,168,255,0.4)' },
    '&.Mui-focused fieldset': { borderColor: 'var(--primary)' },
  },
  '& .MuiInputLabel-root': { color: 'var(--text-secondary)' },
};

const Contact = () => {
  const ref = useReveal();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [toast, setToast] = useState('');

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setToast('Opening your email app…');
  };

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setToast('Email copied to clipboard'); } catch { setToast(EMAIL); }
  };

  return (
    <Box id="contact" component="section" ref={ref} sx={sectionSx}>
      <Box sx={{ maxWidth: 1050, mx: 'auto' }}>
        <SectionHeader eyebrow="Get in touch" title={<>Let's build <span className="gradient-text">something great</span></>}
          subtitle="Have a project, a role, or just an idea? My inbox is always open." />

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1.4fr' }, gap: 3 }}>
          {/* Channels */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {CHANNELS.map((c, i) => (
              <Box key={c.label} className="spot-card reveal" style={{ '--delay': `${i * 90}ms` }} {...spotlightHandlers(4)}
                sx={{ p: 2.5, display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ width: 46, height: 46, borderRadius: 3, display: 'grid', placeItems: 'center', color: '#0a0e18', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', flexShrink: 0 }}>
                  {c.icon}
                </Box>
                <Box component="a" href={c.href} target="_blank" rel="noopener noreferrer" sx={{ flex: 1, minWidth: 0, textDecoration: 'none', color: 'inherit' }}>
                  <Typography sx={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>{c.label}</Typography>
                  <Typography sx={{ fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.value}</Typography>
                </Box>
                {c.copy && (
                  <Tooltip title="Copy email">
                    <IconButton onClick={copyEmail} aria-label="Copy email" sx={{ color: 'var(--text-secondary)', '&:hover': { color: 'var(--accent)' } }}>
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
              <TextField label="Your name" required value={form.name} onChange={update('name')} sx={fieldSx} />
              <TextField label="Your email" type="email" required value={form.email} onChange={update('email')} sx={fieldSx} />
            </Box>
            <TextField label="Message" required multiline minRows={5} value={form.message} onChange={update('message')} sx={fieldSx}
              helperText={`${form.message.length}/1000`} inputProps={{ maxLength: 1000 }}
              FormHelperTextProps={{ sx: { textAlign: 'right', color: 'var(--text-secondary)' } }} />
            <Button type="submit" variant="contained" endIcon={<SendIcon />} className="btn-primary" sx={{ alignSelf: { xs: 'stretch', sm: 'flex-end' } }}>
              Send message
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
