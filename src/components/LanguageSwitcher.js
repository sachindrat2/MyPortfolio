import { useState } from 'react';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemText from '@mui/material/ListItemText';
import CheckIcon from '@mui/icons-material/Check';
import TranslateIcon from '@mui/icons-material/Translate';
import { LANGUAGES, useI18n } from '../i18n';

const LanguageSwitcher = () => {
  const { lang, setLang, t } = useI18n();
  const [anchor, setAnchor] = useState(null);
  const current = LANGUAGES.find((l) => l.code === lang);

  return (
    <>
      <Button
        onClick={(e) => setAnchor(e.currentTarget)}
        startIcon={<TranslateIcon fontSize="small" />}
        aria-label={t.nav.language}
        aria-haspopup="menu"
        sx={{
          textTransform: 'none', borderRadius: 999, px: 1.6, minWidth: 0, fontWeight: 600, fontSize: '0.88rem',
          color: 'var(--text-primary)', border: '1px solid var(--border)', bgcolor: 'rgba(var(--fg-rgb), 0.03)',
          '&:hover': { borderColor: 'var(--primary)', bgcolor: 'rgba(var(--primary-rgb), 0.08)' },
        }}
      >
        {current.short}
      </Button>
      <Menu
        anchorEl={anchor}
        open={!!anchor}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{ paper: { sx: { mt: 1, minWidth: 170, bgcolor: 'var(--glass-strong)', backgroundImage: 'none', backdropFilter: 'blur(14px)', border: '1px solid var(--border)', borderRadius: 3 } } }}
      >
        {LANGUAGES.map((l) => (
          <MenuItem key={l.code} selected={l.code === lang} lang={l.code}
            onClick={() => { setLang(l.code); setAnchor(null); }}>
            <ListItemText primary={l.label} />
            {l.code === lang && <CheckIcon fontSize="small" sx={{ color: 'var(--primary)', ml: 2 }} />}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};

export default LanguageSwitcher;
