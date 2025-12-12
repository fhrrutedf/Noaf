'use client';

import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import {useTranslations} from 'next-intl';

import {useAppStore} from '@/store/useAppStore';

export default function ThemeToggleButton() {
  const t = useTranslations('Common');
  const mode = useAppStore((s) => s.themeMode);
  const toggleTheme = useAppStore((s) => s.toggleTheme);

  return (
    <Tooltip title={t('toggleTheme')}>
      <IconButton onClick={toggleTheme} aria-label={t('toggleTheme')} color="inherit">
        {mode === 'dark' ? <LightModeOutlinedIcon /> : <DarkModeOutlinedIcon />}
      </IconButton>
    </Tooltip>
  );
}
