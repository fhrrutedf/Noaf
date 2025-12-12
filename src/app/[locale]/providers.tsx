'use client';

import {AppRouterCacheProvider} from '@mui/material-nextjs/v14-appRouter';
import CssBaseline from '@mui/material/CssBaseline';
import {ThemeProvider} from '@mui/material/styles';
import {NextIntlClientProvider} from 'next-intl';
import {type ReactNode, useMemo} from 'react';
import {prefixer} from 'stylis';
import rtlPlugin from 'stylis-plugin-rtl';

import {createAppTheme} from '@/theme/createAppTheme';
import {useAppStore} from '@/store/useAppStore';

type ProvidersProps = {
  locale: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  messages: any;
  children: ReactNode;
};

export default function Providers({locale, messages, children}: ProvidersProps) {
  const themeMode = useAppStore((s) => s.themeMode);
  const direction = locale === 'ar' ? 'rtl' : 'ltr';

  const theme = useMemo(
    () => createAppTheme({mode: themeMode, direction}),
    [themeMode, direction],
  );

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <AppRouterCacheProvider
        options={{
          key: direction === 'rtl' ? 'mui-rtl' : 'mui',
          stylisPlugins: direction === 'rtl' ? [prefixer, rtlPlugin] : [],
        }}
      >
        <ThemeProvider theme={theme}>
          <CssBaseline />
          {children}
        </ThemeProvider>
      </AppRouterCacheProvider>
    </NextIntlClientProvider>
  );
}
