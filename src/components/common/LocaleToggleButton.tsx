'use client';

import TranslateOutlinedIcon from '@mui/icons-material/TranslateOutlined';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import {useLocale, useTranslations} from 'next-intl';

import {usePathname, useRouter} from '@/i18n/navigation';
import {localeLabels, type Locale} from '@/i18n/routing';

export default function LocaleToggleButton() {
  const t = useTranslations('Common');
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();

  const nextLocale: Locale = locale === 'ar' ? 'en' : 'ar';

  return (
    <Tooltip title={t('toggleLanguage')}>
      <Button
        onClick={() => router.replace(pathname, {locale: nextLocale})}
        color="inherit"
        startIcon={<TranslateOutlinedIcon />}
        aria-label={t('toggleLanguage')}
      >
        {localeLabels[nextLocale]}
      </Button>
    </Tooltip>
  );
}
