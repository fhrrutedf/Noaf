import '../globals.css';

import {Cairo, Inter} from 'next/font/google';
import {getMessages} from 'next-intl/server';
import {notFound} from 'next/navigation';
import type {ReactNode} from 'react';

import Providers from './providers';

import {locales} from '@/i18n/routing';

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-ar',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-en',
  display: 'swap',
});

type LocaleLayoutProps = {
  children: ReactNode;
  params: {locale: string};
};

export default async function LocaleLayout({children, params}: LocaleLayoutProps) {
  const {locale} = params;
  if (!locales.includes(locale as (typeof locales)[number])) notFound();

  const messages = await getMessages();

  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <body className={`${cairo.variable} ${inter.variable}`}>
        <Providers locale={locale} messages={messages}>
          {children}
        </Providers>
      </body>
    </html>
  );
}
