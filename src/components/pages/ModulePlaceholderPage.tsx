'use client';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import {useTranslations} from 'next-intl';

import type {NavItem} from '@/components/layout/navItems';

type ModulePlaceholderPageProps = {
  labelKey: NavItem['labelKey'];
};

export default function ModulePlaceholderPage({labelKey}: ModulePlaceholderPageProps) {
  const tModules = useTranslations('Modules');
  const tNav = useTranslations('Nav');

  const moduleName = tNav(labelKey);

  return (
    <Box>
      <Typography variant="h4" sx={{mb: 2}}>
        {tModules('placeholderTitle', {module: moduleName})}
      </Typography>
      <Card>
        <CardContent>
          <Typography color="text.secondary">
            {tModules('placeholderBody', {module: moduleName})}
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
