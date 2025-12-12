'use client';

import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import RestartAltOutlinedIcon from '@mui/icons-material/RestartAltOutlined';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import {useLocale, useTranslations} from 'next-intl';

import LocaleToggleButton from '@/components/common/LocaleToggleButton';
import {useAppStore} from '@/store/useAppStore';

export default function SettingsPage() {
  const t = useTranslations('Settings');
  const tCommon = useTranslations('Common');
  const locale = useLocale();

  const themeMode = useAppStore((s) => s.themeMode);
  const toggleTheme = useAppStore((s) => s.toggleTheme);
  const resetMockData = useAppStore((s) => s.resetMockData);

  return (
    <Box>
      <Typography variant="h4" sx={{mb: 2}}>
        {t('title')}
      </Typography>

      <Stack spacing={2}>
        <Card>
          <CardContent>
            <Typography variant="h6" sx={{mb: 1}}>
              {t('appearance')}
            </Typography>
            <Divider sx={{my: 2}} />
            <Stack direction={{xs: 'column', sm: 'row'}} spacing={1}>
              <Button
                variant="outlined"
                startIcon={themeMode === 'dark' ? <LightModeOutlinedIcon /> : <DarkModeOutlinedIcon />}
                onClick={toggleTheme}
              >
                {themeMode === 'dark' ? tCommon('light') : tCommon('dark')}
              </Button>

              <LocaleToggleButton />
            </Stack>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography variant="h6" sx={{mb: 1}}>
              {t('data')}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{mb: 2}}>
              {locale === 'ar'
                ? 'تُحفظ البيانات التجريبية محليًا (IndexedDB مع بديل localStorage) مع تشفير بسيط.'
                : 'Mock data is persisted locally (IndexedDB with localStorage fallback) with lightweight encryption.'}
            </Typography>
            <Button
              variant="contained"
              color="secondary"
              startIcon={<RestartAltOutlinedIcon />}
              onClick={resetMockData}
            >
              {t('resetMockData')}
            </Button>
          </CardContent>
        </Card>
      </Stack>
    </Box>
  );
}
