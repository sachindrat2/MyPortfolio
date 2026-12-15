import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import { useThemeMode } from '../theme';
import { useI18n } from '../i18n';

const ThemeToggle = () => {
  const { mode, toggle } = useThemeMode();
  const { t } = useI18n();
  const label = mode === 'dark' ? t.nav.toLight : t.nav.toDark;

  return (
    <Tooltip title={label}>
      <IconButton onClick={toggle} aria-label={label} className="theme-toggle"
        sx={{ color: 'var(--text-primary)', border: '1px solid var(--border)', width: 38, height: 38 }}>
        <span className={`theme-toggle-icon ${mode}`} key={mode}>
          {mode === 'dark' ? <LightModeOutlinedIcon fontSize="small" /> : <DarkModeOutlinedIcon fontSize="small" />}
        </span>
      </IconButton>
    </Tooltip>
  );
};

export default ThemeToggle;
