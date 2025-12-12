'use client';

import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import {useTranslations} from 'next-intl';

import KpiCard from '@/components/dashboard/KpiCard';
import {useAppStore} from '@/store/useAppStore';

export default function DashboardPage() {
  const t = useTranslations('Dashboard');
  const counter = useAppStore((s) => s.demoCounter);
  const increment = useAppStore((s) => s.incrementCounter);

  return (
    <Box>
      <Typography variant="h4" sx={{mb: 2}}>
        {t('title')}
      </Typography>

      <Grid container spacing={2}>
        <Grid item xs={12} md={4}>
          <KpiCard label={t('kpiPatients')} value="128" />
        </Grid>
        <Grid item xs={12} md={4}>
          <KpiCard label={t('kpiAppointments')} value="23" />
        </Grid>
        <Grid item xs={12} md={4}>
          <KpiCard label={t('kpiRevenue')} value="$42,000" />
        </Grid>

        <Grid item xs={12} md={8}>
          <Card sx={{height: '100%'}}>
            <CardContent>
              <Typography variant="h6" sx={{mb: 2}}>
                {t('chartTitle')}
              </Typography>
              <Box
                role="img"
                aria-label={t('chartTitle')}
                sx={{
                  borderRadius: 2,
                  border: '1px dashed',
                  borderColor: 'divider',
                  height: {xs: 220, md: 280},
                }}
              />
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{height: '100%'}}>
            <CardContent>
              <Typography variant="body2" color="text.secondary" sx={{mb: 1}}>
                {t('demoCounter')}
              </Typography>
              <Typography variant="h5" sx={{fontWeight: 800}}>
                {counter}
              </Typography>
              <Button
                variant="contained"
                startIcon={<AddOutlinedIcon />}
                onClick={increment}
                sx={{mt: 2}}
              >
                {t('increment')}
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
